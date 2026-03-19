// const axios = require('axios');
// require('dotenv').config();

// const testGemini = async () => {
//     const API_KEY = process.env.API_KEY;
//     // We are using 'gemini-1.5-flash' but making sure the URL is perfect
//     const url = `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${API_KEY}`;

//     const payload = {
//         contents: [{
//             parts: [{ text: "Say 'System Online' if you can read this." }]
//         }]
//     };

//     try {
//         console.log("Checking Gemini API...");
//         const response = await axios.post(url, payload);
//         console.log("SUCCESS! Response:", response.data.candidates[0].content.parts[0].text);
//     } catch (error) {
//         console.error("STILL FAILING:");
//         if (error.response) {
//             console.error("Status:", error.response.status);
//             console.error("Message:", error.response.data.error.message);
//         } else {
//             console.error(error.message);
//         }
//     }
// };

// testGemini();


const { GoogleGenerativeAI } = require("@google/generative-ai");

// Access your API key (best practice is using process.env.API_KEY)
const genAI = new GoogleGenerativeAI("AIzaSyA-KbXJUulLzP6k_sz2q1wpUPnf691bq7s");

async function run() {
  // Use a lightweight, fast model like gemini-1.5-flash
  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

  const prompt = "Explain how to spell apple in one sentence.";

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    console.log(response.text());
  } catch (error) {
    console.error("Error calling Gemini API:", error.message);
  }
}

run();
