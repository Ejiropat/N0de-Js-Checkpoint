
const nodemailer = require('nodemailer');

// Create transporter (using Ethereal email for testing)
const transporter = nodemailer.createTransporter({
  host: 'smtp.ethereal.email',
  port: 587,
  auth: {
    user: 'your-ethereal-username', // Replace with your Ethereal username
    pass: 'your-ethereal-password'  // Replace with your Ethereal password
  }
});

// Email options
const mailOptions = {
  from: '"Node.js Test" <test@example.com>',
  to: 'recipient@example.com', // Replace with actual email
  subject: 'Test Email from Node.js',
  text: 'Hello from Node.js! This is a test email.',
  html: '<b>Hello from Node.js!</b><p>This is a test email.</p>'
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error occurred:', error);
  }
  console.log('Email sent successfully!');
  console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
});