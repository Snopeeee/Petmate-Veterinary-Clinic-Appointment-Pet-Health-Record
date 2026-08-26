# PetMate Veterinary Clinic Mobile App

PetMate is a **mobile-only** Expo/React Native prototype for pet owners. It helps users schedule veterinary appointments, manage pet profiles and medical records, receive vaccination reminders, pay clinic invoices, and download health reports.

## Mobile features

- Home dashboard with health overview and upcoming visits
- Interactive appointment calendar and booking flow
- Multiple pet profiles
- Searchable medical-record timeline
- Vaccination status and smart reminders
- Payments, receipts, and payment-method view
- Health reports and care analytics
- Clinic support and account settings

## Run on a phone

1. Install [Expo Go](https://expo.dev/go) on an Android or iPhone.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the mobile development server:

   ```bash
   npm start
   ```

4. Scan the QR code with Expo Go.

The app is locked to portrait orientation and intentionally has no web entry point or web script.

## Prototype notes

The app uses local sample data for Mary Jean, Mochi, and Luna. Buttons, bottom navigation, filters, booking, payment, notifications, downloadable-report feedback, and settings actions are interactive prototype behaviors; no production backend is connected yet.

## Figma prototype

- [Open the editable PetMate mobile prototype in Figma](https://www.figma.com/design/Nvj28zSRwLvX2DSe1syGSi/PetMate-Veterinary-Clinic-%E2%80%94-Final-Project-Prototype?node-id=0-1&p=f)
- `Page 0 — Prototype Flow` contains the blue interaction connections between the mobile screens.
- `Page 1` through `Page 8` contain the individual Homepage, Appointments, Pets, Medical Records, Vaccines, Payments, Reports, and More screens.
- Standalone SVG exports of all eight screens are stored in [`figma-imports`](./figma-imports/).
