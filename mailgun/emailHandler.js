import FormData from "form-data";
import Mailgun from "mailgun.js";

//Will build out an HTML template for emails
export async function sendAccountCreationEmail(name, email) {
  const mailgun = new Mailgun(FormData);
  const mg = mailgun.client({
    username: "api",
    key: process.env.MAILGUN_API_KEY,
    url: process.env.MAILGUN_BASE_URL,
  });
  try {
    const data = await mg.messages.create(process.env.MAILGUN_SANDBOX_DOMAIN, {
      from: `Mailgun Sandbox <postmaster@${process.env.MAILGUN_SANDBOX_DOMAIN}>`,
      to: [`${name} <${email}>`],
      subject: "Wish List Account Created",
      text: `Hello ${name}! Thank you for creating account on the Video Game Wishlist!`,
      html: "<h1>ACCOUNT CREATED</h1>",
    });
    console.log(data.message);
  } catch (error) {
    console.log(`Error sending Email: ${error.message}`);
  }
}
