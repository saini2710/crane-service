# Saini Crane Service â€“ Static Website

This directory contains a fully static website ready to be uploaded to `public_html/` on any standard Apache/cPanel host.

## Folder layout
```
project-root/
â”œâ”€â”€ index.html
â”œâ”€â”€ about.html
â”œâ”€â”€ services.html
â”œâ”€â”€ gallery.html
â”œâ”€â”€ contact.html
â”œâ”€â”€ enquiry.html
â”œâ”€â”€ assets/
â”‚   â”œâ”€â”€ css/style.css
â”‚   â”œâ”€â”€ js/main.js
â”‚   â””â”€â”€ images/   (all images from the original site)
â”œâ”€â”€ sitemap.xml
â”œâ”€â”€ robots.txt
â””â”€â”€ redirects.txt
```

## Local preview
```bash
cd D:\newwww\crane
python -m http.server 8000   # any static server works
```
Open `http://localhost:8000` in a browser.

## Deployment
Upload **all files and folders** (excluding the `scrape/` folder) to your `public_html/` directory. No serverâ€‘side code is required.

---
The HTML has been cleaned, external assets replaced with local copies, and minimal styling applied while preserving the original business information.
