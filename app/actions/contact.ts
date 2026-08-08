"use server";

interface ContactFormState {
  success: boolean;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { success: false, message: "All fields are required." };
  }

  if (!EMAIL_REGEX.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  if (message.length > 2000) {
    return { success: false, message: "Message must be under 2000 characters." };
  }

  // TODO: wire to Resend once RESEND_API_KEY is configured.
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: "Portfolio <noreply@rickyzaman.com>",
  //   to: "ricky.zaman@outlook.com",
  //   subject: `Portfolio contact from ${name}`,
  //   text: `From: ${name} <${email}>\n\n${message}`,
  // });

  return {
    success: true,
    message: "Thanks for reaching out — I'll get back to you within a day or two.",
  };
}
