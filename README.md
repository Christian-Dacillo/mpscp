# NTC Mobile Phone Service Center Permit

Professional Angular 21 web application that recreates the National Telecommunications Commission Mobile Phone Service Center Permit form as a printable document.

## Features

- **Exact Form Replication**: Matches the official NTC permit layout
- **Editable Fields**: All form fields can be edited
- **Print Support**: Print-optimized CSS for A4 paper
- **PDF Export**: Export via browser print-to-PDF
- **Responsive**: Desktop-first with horizontal scroll on mobile
- **Professional Styling**: Times New Roman font, official government form appearance

## Tech Stack

- Angular 19+ (Standalone Components)
- TypeScript
- SCSS
- Reactive Forms
- Angular Router

## Installation

```bash
npm install
```

## Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

## Build

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

## Usage

1. Click **Edit** to enable form editing
2. Fill in or modify the permit details
3. Click **Save** to lock the form
4. Click **Print** to print the document
5. Click **Export PDF** to save as PDF (uses browser print dialog)
6. Click **Reset** to clear all fields

## Form Fields

- Permit Number
- Date Issued
- Service Center Name
- Business Address
- Telephone & Fax
- SEC/DTI Registration Number
- Validity Period (From/To dates)
- O.R. Number, Date Paid, Amount, Doc Stamp Tax
- Encoded By

## Print Instructions

When printing:
- Select A4 paper size
- Enable background graphics
- Set margins to default
- For PDF export, choose "Save as PDF" as the printer

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   └── mobile-permit-page/
│   │       ├── mobile-permit-page.component.ts
│   │       ├── mobile-permit-page.component.html
│   │       └── mobile-permit-page.component.scss
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── assets/
│   ├── ntc-logo.png (replace with actual logo)
│   └── bagong-pilipinas.png (replace with actual logo)
├── index.html
├── main.ts
└── styles.scss
```

## Customization

Replace placeholder logos in `public/assets/` with actual:
- `ntc-logo.png` - NTC circular logo
- `bagong-pilipinas.png` - Bagong Pilipinas logo

## License

For educational and demonstration purposes.
