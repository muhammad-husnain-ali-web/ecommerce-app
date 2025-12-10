import nodemailer from "nodemailer";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);


    function generateOtpEmail(purpose, name, otp) {
  let subject = "";
  let intro = "";

  switch (purpose) {
    case "register":
      subject = "Verify your email";
      intro = `Thank you for registering with <b>SwiftMart</b>. To complete your registration, please verify your email address using the OTP below:`;
      break;

    case "login":
      subject = "Login Verification OTP";
      intro = `We noticed a login attempt to your <b>SwiftMart</b> account. For your security, please confirm it’s you by entering the OTP below:`;
      break;

    case "forgot-password":
      subject = "Password Reset OTP";
      intro = `We received a request to reset your <b>SwiftMart</b> account password. Use the OTP below to proceed:`;
      break;
  }

  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; background-color:#f9f9f9;">
      <h2 style="color:#0084d6;">Hello, <b>${name}</b> 👋</h2>
      <p>${intro}</p>
      
      <div style="text-align:center; margin: 20px 0;">
        <span style="font-size:22px; font-weight:bold; color:#333; border:2px dashed #0084d6; padding:10px 20px; border-radius:8px;">
          ${otp}
        </span>
      </div>

      <p>This OTP will expire in <b>10 minutes</b>.</p>
      <p>If you did not request this, please ignore this email.</p>
      
      <hr style="margin:20px 0;">
      <p style="font-size:12px; color:#555;">
        Regards, <br/>
        The <b>SwiftMart</b> Team
      </p>
    </div>
  `;

  return { subject, html };
}



export async function sendEmail(otp, name, email, purpose) {
  try {
    const transporter = nodemailer.createTransport({
                service: "gmail", // You can use Outlook, Yahoo, custom SMTP too
                auth: {
                    user: process.env.EMAIL_USER, // your email
                    pass: process.env.EMAIL_PASS, // your app password
                },
            });
            const {subject, html} = generateOtpEmail(purpose, name, otp)
            

             const mailOptions = {
            from: `"SwiftMart" <${process.env.EMAIL_USER}>`,
            to: email,
            subject,
            html
        };

        await transporter.sendMail(mailOptions);


  } catch {
    return null;
  }
}
