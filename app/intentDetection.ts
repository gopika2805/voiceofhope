export const detectIntent = (text: string) => {
  const message = text.toLowerCase();

  // FOOD KEYWORDS
  const foodKeywords = [
    "food",
    "saapadu",
    "sapadu",
    "saapaadu",
    "hungry",
    "meal",
    "சாப்பாடு",
    "உணவு",
  ];

  // EDUCATION KEYWORDS
  const educationKeywords = [
    "education",
    "study",
    "school",
    "padikka",
    "padipu",
    "padippu",
    "book",
    "class",
    "படிப்பு",
    "கல்வி",
  ];

  // Check food
  for (let word of foodKeywords) {
    if (message.includes(word)) {
      return "food";
    }
  }

  // Check education
  for (let word of educationKeywords) {
    if (message.includes(word)) {
      return "education";
    }
  }

  return "unknown";
};
