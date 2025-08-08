import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    // Konfigurasi transporter email (sesuaikan dengan provider email Anda)
    const transporter = nodemailer.createTransporter({
      service: "gmail", // atau provider lain
      auth: {
        user: process.env.EMAIL_USER, // email pengirim
        pass: process.env.EMAIL_PASS, // password aplikasi
      },
    });

    // Opsi email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO, // email tujuan
      subject: `Pesan dari ${name} - Momentis Invitation`,
      html: `
        <h3>Pesan Baru dari Website</h3>
        <p><strong>Nama:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Pesan:</strong></p>
        <p>${message}</p>
      `,
    };

    // Kirim email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email berhasil dikirim!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error mengirim email:", error);
    return NextResponse.json(
      { message: "Gagal mengirim email" },
      { status: 500 }
    );
  }
}
