// Bad words filter and community guidelines utility
const badWords = [
  // Common inappropriate words (keeping it minimal for demonstration)
  'fuck', 'shit', 'damn', 'bitch', 'ass', 'hell', 'crap', 'piss',
  'bastard', 'whore', 'slut', 'dick', 'cock', 'pussy', 'tits',
  // Add more as needed
];

// More comprehensive bad words list with variations
const badWordsExtended = [
  ...badWords,
  // Variations with numbers/symbols
  'f*ck', 'sh*t', 'b*tch', 'a$$', 'h3ll',
  // Leetspeak variations
  'fvck', 'sh1t', 'b1tch', 'a55', 'h311',
];

export const containsBadWords = (text) => {
  if (!text) return false;
  
  const lowerText = text.toLowerCase();
  return badWordsExtended.some(word => {
    // Check for exact word matches (with word boundaries)
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(lowerText);
  });
};

export const filterBadWords = (text) => {
  if (!text) return text;
  
  let filteredText = text;
  badWordsExtended.forEach(word => {
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    filteredText = filteredText.replace(regex, '*'.repeat(word.length));
  });
  
  return filteredText;
};

export const communityGuidelines = {
  title: "Community Guidelines",
  rules: [
    "🚫 No inappropriate, offensive, or adult content",
    "🤝 Be respectful and supportive to all members",
    "📚 Keep discussions focused on study-related topics",
    "🔒 Respect privacy - don't share personal information",
    "📝 Use clear, appropriate language in group names and descriptions",
    "⚠️ Report any violations to maintain a safe learning environment"
  ],
  warning: "Groups with inappropriate content will be removed and users may be banned."
};

export const validateGroupContent = (groupName, description) => {
  const errors = [];
  
  if (containsBadWords(groupName)) {
    errors.push("Group name contains inappropriate language");
  }
  
  if (containsBadWords(description)) {
    errors.push("Group description contains inappropriate language");
  }
  
  if (groupName && groupName.length < 3) {
    errors.push("Group name must be at least 3 characters long");
  }
  
  if (groupName && groupName.length > 50) {
    errors.push("Group name must be less than 50 characters");
  }
  
  if (description && description.length > 200) {
    errors.push("Group description must be less than 200 characters");
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};
