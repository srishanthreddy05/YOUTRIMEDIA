// testEmail.js
require("dotenv").config();
const axios = require("axios");

async function test() {
  try {
    const res = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: "Test",
          email: "srishanthreddyy05@gmail.com",
        },
        to: [
          {
            email: "srishanthreddyy05@gmail.com", // CHANGE THIS
            name: "You",
          },
        ],
        subject: "TEST MAIL 🚀",
        htmlContent: "<h1>Hello from Brevo</h1>",
        textContent: "Hello from Brevo",
      },
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("SUCCESS:", res.data);
  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);
  }
}

test();