"use server";

import connectDb from "@/lib/mongodb";
import Contact from "../models/Contact";
import { getToEmail } from "../helpers/getToEmail";
import { sendMailWithAttachments } from "../helpers/sendMailWithAttatchments";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export async function submitContact(
  formData: FormData,
): Promise<{ success: boolean; message?: string }> {
  try {
    const data = {
      name: formData.get("SingleLine") as string,
      email: formData.get("Email") as string,
      company: formData.get("SingleLine1") as string,
      phone: formData.get("PhoneNumber_countrycode") as string,
      budget: formData.get("Dropdown") as string,
      service: formData.get("Dropdown1") as string,
      message: formData.get("MultiLine") as string,
      page_url: formData.get("SingleLine2") as string,
    };

    // Every field is mandatory. The browser enforces this too, but the server
    // must not rely on it: a direct request skips the form entirely.
    const filled = (value: string | null | undefined) =>
      typeof value === "string" && value.trim() !== "" && value.trim() !== "-Select-";
    const complete =
      filled(data.name) &&
      data.name.trim().length >= 3 &&
      filled(data.email) &&
      EMAIL_REGEX.test(data.email.trim()) &&
      filled(data.company) &&
      filled(data.phone) &&
      data.phone.replace(/\D/g, "").length >= 5 &&
      filled(data.budget) &&
      filled(data.service) &&
      filled(data.message);
    if (!complete) {
      return { success: false, message: "Please fill in all fields." };
    }

    await connectDb();
    const contact = await Contact.create(data);

    if (!contact) {
      console.error("Form submission failed");
      return { success: false };
    }

    const toEmail = await getToEmail("contact");

    const emails = toEmail.split(",").map((e: string) => e.trim());

    await sendMailWithAttachments({
      type: "contact",
      to: emails[0],
      cc: emails.slice(1),
      subject: `New Contact Application: ${data.name}`,
      fields: data,
    });

    return { success: true };
  } catch (err) {
    console.error("Server error:", err);
    return { success: false };
  }
}
