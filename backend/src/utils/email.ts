import nodemailer from 'nodemailer';
import { config } from '../config';

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: config.email.port === 465,
  auth: {
    user: config.email.user,
    pass: config.email.pass,
  },
});

export const sendEmail = async (options: { to: string; subject: string; html: string; }) => {
  await transporter.sendMail({
    from: config.email.from,
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
};

export const sendBookingEmail = async (to: string, payload: { name: string; serviceName: string; date: string; time: string; zoomLink: string; notes?: string; }) => {
  const body = `
    <h2>Booking Confirmed</h2>
    <p>Hi ${payload.name},</p>
    <p>Your appointment for <strong>${payload.serviceName}</strong> is confirmed.</p>
    <p><strong>Date:</strong> ${payload.date}</p>
    <p><strong>Time:</strong> ${payload.time}</p>
    <p><strong>Zoom Link:</strong> <a href="${payload.zoomLink}">${payload.zoomLink}</a></p>
    <p>${payload.notes ? `Notes: ${payload.notes}` : ''}</p>
    <p>Thanks for choosing Webrix Solutions.</p>
  `;
  await sendEmail({ to, subject: 'Webrix Solutions Booking Confirmation', html: body });
};

export const sendAdminNotificationEmail = async (options: { subject: string; html: string }) => {
  await sendEmail({
    to: config.email.user,
    subject: options.subject,
    html: options.html,
  });
};

export const sendContactEmail = async (payload: { name: string; email: string; phone: string; message: string; }) => {
  const body = `
    <h2>New Contact Request</h2>
    <p><strong>Name:</strong> ${payload.name}</p>
    <p><strong>Email:</strong> ${payload.email}</p>
    <p><strong>Phone:</strong> ${payload.phone}</p>
    <p><strong>Message:</strong></p>
    <p>${payload.message}</p>
  `;
  await sendAdminNotificationEmail({ subject: 'New Webrix Solutions Inquiry', html: body });
};
