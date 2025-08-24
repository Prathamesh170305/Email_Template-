import nodemailer from "nodemailer";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

// SMTP transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Function to send email using template
export const sendEmail = async ({ to, subject, templateName, context }) => {
  try {
    // Load HTML template
    const templatePath = path.join(
      process.cwd(),
      "emailTemplates",
      `${templateName}.html`
    );
    let html = fs.readFileSync(templatePath, "utf-8");

    // Replace template placeholders with context values
    for (const key in context) {
      const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
      html = html.replace(regex, context[key]);
    }

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    console.log(`✅ Email sent to ${to}`);
  } catch (err) {
    console.error(`❌ Failed to send email: ${err}`);
    throw err;
  }
};
