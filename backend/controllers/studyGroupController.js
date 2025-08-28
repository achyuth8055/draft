const StudyGroup = require('../models/StudyGroup');
const Message = require('../models/Message');

// @desc    Get all groups the current user is a member of
exports.getMyGroups = async (req, res) => {
  try {
    const groups = await StudyGroup.find({ members: req.user.id });
    res.status(200).json({ success: true, data: groups });
  } catch (err) { res.status(500).json({ success: false, error: 'Server Error' }); }
};

// @desc    Create a new study group
exports.createGroup = async (req, res) => {
  try {
    const { name, description } = req.body;
    const group = await StudyGroup.create({
      name,
      description,
      members: [req.user.id] // Creator is the first member
    });
    res.status(201).json({ success: true, data: group });
  } catch (err) { res.status(400).json({ success: false, error: err.message }); }
};

// @desc    Find groups to join (that the user is not already in)
exports.findGroups = async (req, res) => {
    try {
        const groups = await StudyGroup.find({ members: { $ne: req.user.id } });
        res.status(200).json({ success: true, data: groups });
    } catch (err) { res.status(500).json({ success: false, error: 'Server Error' }); }
};

// @desc    Join a study group
exports.joinGroup = async (req, res) => {
    try {
        const group = await StudyGroup.findById(req.params.groupId);
        if (!group) {
            return res.status(404).json({ success: false, error: 'Group not found' });
        }
        // Add user to members array if not already present
        if (!group.members.includes(req.user.id)) {
            group.members.push(req.user.id);
            await group.save();
        }
        res.status(200).json({ success: true, data: group });
    } catch (err) { res.status(500).json({ success: false, error: 'Server Error' }); }
};

// @desc    Get all messages for a specific group
exports.getMessagesForGroup = async (req, res) => {
  try {
    const messages = await Message.find({ studyGroup: req.params.groupId })
      .populate('user', 'name');
    res.status(200).json({ success: true, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Create a new message in a group
exports.createMessage = async (req, res) => {
  try {
    const { containsBadWords, filterBadWords } = require('../utils/contentFilter');
    
    // Check for bad words and auto-delete if found
    if (containsBadWords(req.body.text)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Message contains inappropriate content and has been blocked.' 
      });
    }

    const message = await Message.create({
      text: req.body.text,
      user: req.user.id,
      studyGroup: req.params.groupId,
    });
    
    const populatedMessage = await Message.findById(message._id).populate('user', 'name');
    res.status(201).json({ success: true, data: populatedMessage });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Delete a study group
// @route   DELETE /api/groups/:groupId
// @access  Private (only group creator)
exports.deleteGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.groupId);
    
    if (!group) {
      return res.status(404).json({ success: false, error: 'Group not found' });
    }

    // Check if user is the creator (first member)
    if (group.members[0].toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Only group creator can delete the group' });
    }

    // Delete all messages in the group
    await Message.deleteMany({ studyGroup: req.params.groupId });
    
    // Delete the group
    await StudyGroup.findByIdAndDelete(req.params.groupId);

    res.status(200).json({ success: true, message: 'Group deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Leave a study group
// @route   PUT /api/groups/:groupId/leave
// @access  Private
exports.leaveGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.groupId);
    
    if (!group) {
      return res.status(404).json({ success: false, error: 'Group not found' });
    }

    // Remove user from members array
    group.members = group.members.filter(member => member.toString() !== req.user.id);
    
    // If no members left, delete the group
    if (group.members.length === 0) {
      await Message.deleteMany({ studyGroup: req.params.groupId });
      await StudyGroup.findByIdAndDelete(req.params.groupId);
      return res.status(200).json({ success: true, message: 'Left group and group was deleted (no members remaining)' });
    }

    await group.save();
    res.status(200).json({ success: true, message: 'Left group successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
