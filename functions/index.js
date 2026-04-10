const functions = require('firebase-functions');
const admin = require('firebase-admin');
const { GoogleGenerativeAI } = require("@google/generative-ai");

admin.initializeApp();

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.gradeQuiz = functions.firestore
  .document("submissions/{id}")
  .onCreate((snap, context) => {
    const data = snap.data();
    
    // Validate that required fields exist
    if (!data || !data.answers || !data.correctAnswers) {
      console.error("Missing required fields for grading");
      return null;
    }

    let score = 0;

    data.answers.forEach((a, i) => {
      // Ensure correctAnswers[i] exists to avoid index errors
      if (data.correctAnswers[i] !== undefined && a === data.correctAnswers[i]) {
        score += 10;
      }
    });

    return snap.ref.update({ score });
  });

exports.gradeSpeaking = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
  }

  const { text } = data;
  if (!text) {
    throw new functions.https.HttpsError('invalid-argument', 'Text is required.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(`Score this English speaking (0-10): ${text}`);
    const response = await result.response;
    return { score: response.text() };
  } catch (error) {
    console.error("Error grading speaking:", error);
    throw new functions.https.HttpsError('internal', 'Error grading speaking.');
  }
});
