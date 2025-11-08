// smtp-test.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config({ path: ".env" }); // Charge ton fichier .env.local

async function testSMTP() {
  try {
    let transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: true, // true si port = 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Vérifie la connexion
    await transporter.verify();
    console.log("✅ Connexion SMTP réussie !");
  } catch (err) {
    console.error("❌ Erreur de connexion SMTP :", err.message);
  }
}

testSMTP();
