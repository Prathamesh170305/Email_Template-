import { sendEmail } from "./emailService.js";

const testEmail = async () => {
  try {
    await sendEmail({
      to: "wankhadeprathamesh17@gmail.com",  // Replace with your test email
      subject: "Test Email from Hackathon Template",
      templateName: "welcome",      // Make sure this template exists
      context: {
        title: "Test Email",
        name: "Tester",
        message: "This is a test email to verify the service works.",
      },
    });
    console.log("✅ Email service works!");
  } catch (err) {
    console.error("❌ Email service failed:", err);
  }
};

testEmail();
