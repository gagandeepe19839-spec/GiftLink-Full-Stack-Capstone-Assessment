
const natural = require("natural");

const tokenizer = new natural.WordTokenizer();

function analyzeSentiment(text) {
    const tokens = tokenizer.tokenize(text);

    const positiveWords = ["good", "great", "excellent", "happy", "love"];
    const negativeWords = ["bad", "poor", "terrible", "sad", "hate"];

    let score = 0;

    tokens.forEach(word => {
        const w = word.toLowerCase();

        if (positiveWords.includes(w)) {
            score++;
        }

        if (negativeWords.includes(w)) {
            score--;
        }
    });

    if (score > 0) return "positive";
    if (score < 0) return "negative";

    return "neutral";
}

module.exports = { analyzeSentiment };
