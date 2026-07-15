"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function send(
  email: string,
  message: string,
  name: string,
  phone: string,
  reason: string,
  company: string,
) {
  try {
    const { data, error } = await resend.emails.send({
      from: "DHISA <web@dhisa.com.mx>",
      to: "mike@dhisa.com.mx",
      template: {
        id: "contact",
        variables: {
          email,
          message,
          name,
          phone,
          reason,
          company,
        },
      },
    });

    if (error) {
      console.error("Error interno de Resend:", error);
      return { success: false, message: error.message };
    }

    return { success: true, data };
  } catch (err) {
    console.error("Excepción en el servidor:", err);
    return { success: false, message: "Error interno del servidor." };
  }
}
