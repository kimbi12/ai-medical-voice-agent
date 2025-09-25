import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/config/db';
import { appointmentsTable } from '@/config/schema';

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { datetime, email, phone, userId, doctorId } = body;

    if (!datetime || !email || !userId || !doctorId) {
      return NextResponse.json(
        { message: 'datetime, email, userId, and doctorId are required.' },
        { status: 400 }
      );
    }

    // Insert appointment into DB
    const insertedAppointment = await db
      .insert(appointmentsTable)
      .values({
        datetime,
        email,
        phone: phone ?? null,
        userId,
        doctorId,
      })
      .returning();

    // Prepare confirmation email
    const mailOptions = {
      from: `"Clinic" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Appointment Confirmation',
      text: `Dear user,\n\nYour appointment is confirmed for ${datetime}.\n\nThank you!`,
    };

    // Send confirmation email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      message: 'Appointment booked successfully and confirmation email sent.',
      appointment: insertedAppointment[0],
    });
  } catch (error) {
    console.error('Error booking appointment:', error);
    return NextResponse.json(
      { message: 'Internal server error.' },
      { status: 500}
);
}
}
