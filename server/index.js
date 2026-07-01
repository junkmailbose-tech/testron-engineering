require('dotenv').config()

const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, city, country, address, subject, message } = req.body

  if (!name || !email || !phone || !city || !country || !address) {
    return res.status(400).json({
      error: 'Name, email, phone, city, country, and address are required.',
    })
  }

  console.log('New contact enquiry:', {
    name,
    email,
    phone,
    city,
    country,
    address,
    subject,
    message,
    at: new Date().toISOString(),
  })

  // Optional: send email via nodemailer when SMTP env vars are set
  if (process.env.SMTP_HOST) {
    try {
      const nodemailer = require('nodemailer')
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO || 'thejas.dharmaraj@testronengineering.com',
        replyTo: email,
        subject: subject ? `Website enquiry: ${subject}` : `Website enquiry from ${name}`,
        html: [
          `<p><strong>Name:</strong> ${name}</p>`,
          `<p><strong>Email:</strong> ${email}</p>`,
          `<p><strong>Phone:</strong> ${phone || 'N/A'}</p>`,
          `<p><strong>City:</strong> ${city || 'N/A'}</p>`,
          `<p><strong>Country:</strong> ${country || 'N/A'}</p>`,
          `<p><strong>Address:</strong> ${address || 'N/A'}</p>`,
          `<p><strong>Subject:</strong> ${subject || 'N/A'}</p>`,
          `<p><strong>Message:</strong></p>`,
          `<p>${(message || '').replace(/\n/g, '<br>')}</p>`,
        ].join('\n'),
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || 'N/A'}`,
          `City: ${city || 'N/A'}`,
          `Country: ${country || 'N/A'}`,
          `Address: ${address || 'N/A'}`,
          `Subject: ${subject || 'N/A'}`,
          '',
          message || '',
        ].join('\n'),
      })
    } catch (err) {
      console.error('Email send failed:', err)
      return res.status(500).json({ error: 'Failed to send email.' })
    }
  }

  res.json({ success: true })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(__dirname, '..', 'client', 'dist')
  app.use(express.static(clientDist))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Testron API running on http://localhost:${PORT}`)
})
