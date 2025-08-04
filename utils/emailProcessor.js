import nodemailer from "nodemailer";

//send email
const processEmail = async (obj) => {
  // create email transporter
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SMTP,
    port: +process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER, // generated ethereal user
      pass: process.env.EMAIL_PASS, // generated ethereal password
    },
  });

  const info = await transporter.sendMail({
    from: `"DC class room" <${process.env.EMAIL_USER}>`,
    ...obj,
  });

  console.log("Message sent:", info.messageId);
};

export const sendEmailVerificationTemplete = async ({ to, url, userName }) => {
  const obj = {
    to,
    subject: "Verify your email",
    text: `Please verify your email by copy and peasting the link to your browser. ${url}`,
    html: `
    <p>Dear ${userName},</p>
   
    <h1>To verify your account, please cick the button below</h1>
    <br />
    <br />
    <br />

<a href=${url} target="_blank" style="background: green; color: white; padding: 2rem; border-radius: 10px"> Verify Your Eamil Now</a> 

     <br />
    <br />
    <br />
    <p>Thank you for registering with us!</p>
    <p>Best regards,</p>
    <p>DC class room</p>
     
    `,
  };

  await processEmail(obj);
};
