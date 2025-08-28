// Bad words filter utility for backend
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

const containsBadWords = (text) => {
  if (!text) return false;
  
  const lowerText = text.toLowerCase();
  return badWordsExtended.some(word => {
    // Check for exact word matches (with word boundaries)
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(lowerText);
  });
};

const filterBadWords = (text) => {
  if (!text) return text;
  
  let filteredText = text;
  badWordsExtended.forEach(word => {
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    filteredText = filteredText.replace(regex, '*'.repeat(word.length));
  });
  
  return filteredText;
};

module.exports = {
  containsBadWords,
  filterBadWords
};
