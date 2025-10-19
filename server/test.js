const nodemailer = require("nodemailer");

console.log("Starting email send script...");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "dave31d04@gmail.com",
        pass: "cdcd sgdy nttk zfos",
    },
});

transporter.verify(function(error, success) {
    if (error) {
        console.error("Transporter verification failed:", error);
    } else {
        console.log("Server is ready to take messages");
    }
});

async function sendTestEmail() {
    console.log("Preparing to send test email...");
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_FROM || "22B81A0591@cvr.ac.in",
            to: "muralimanas30@gmail.com",
            subject: "Test Email from Nodemailer",
            text: "Hello! This is a test email sent using Nodemailer.",
        });
        console.log("Email sent successfully!");
        console.log("Response:", info.response || info.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
    }
}

sendTestEmail();
