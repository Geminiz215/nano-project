import nodemailer from "nodemailer";

export async function sendEmail(to: string, subject: string, html: string) {
  var user = process.env.SMTP_USER || "thif215@gmail.com";
  var pass = process.env.SMTP_PASS || "tous chhr olqa tyti";
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: user,
      pass: pass,
    },
  });

  const mailOptions = {
    from: user,
    to,
    subject,
    html,
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
}
