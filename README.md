# Testron Engineering Website

Modern React + Node.js website for [Testron Engineering](https://www.testronengineering.com) with **RTL (Right-to-Left) support** for Arabic and other RTL languages.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4 |
| Backend | Node.js, Express |
| i18n | react-i18next (English LTR + Arabic RTL) |

## RTL Support

The site automatically switches layout direction when the user selects Arabic:

- Sets `dir="rtl"` and `lang="ar"` on the `<html>` element
- Uses Tailwind **logical properties** (`ms-`, `me-`, `start-`, `end-`, `text-start`) so spacing and alignment flip correctly
- Loads **Noto Sans Arabic** font for Arabic text

To add more RTL languages (Urdu, Persian, Hebrew), add a locale file under `client/src/i18n/locales/` and register it in `client/src/i18n/index.ts`. Languages in the `RTL_LANGUAGES` array will automatically get RTL layout.

## Getting Started

```bash
# Install all dependencies
npm install
cd client && npm install
cd ../server && npm install

# Run frontend (port 5173) + backend (port 3001) together
npm run dev
```

Open **http://localhost:5173** in your browser.

Use the **English / العربية** toggle in the header to switch languages and see RTL in action.

## Pages (matching source site URLs)

| Route | Page |
|-------|------|
| `/` | Home — hero, advantages, clients, contact form |
| `/about` | About — company story, values, offerings |
| `/custom-machinery` | Machines — twin screw extruders, specs, applications |
| `/spares` | Spares — screw elements, barrels, gearboxes, dies |
| `/services` | Services — training, AMC, repairs, upgrades |
| `/spares_services` | Spares & Services overview |
| `/contact-us` | Contact — offices + enquiry form |

Content and images are sourced from [testronengineering.com](https://www.testronengineering.com).

## Contact Form

The contact form POSTs to `/api/contact`. In development, Vite proxies this to the Express server on port 3001.

To enable email delivery, copy `server/.env.example` to `server/.env` and fill in your SMTP credentials.

## Production

```bash
npm run build          # Builds client to client/dist
npm start              # Serves API + static files from client/dist
```

## License

Private — Testron Engineering
