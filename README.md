# Aurora Bank App (React Native + Expo)

Modern banking demo app built with Expo Router, React Native, and TypeScript.

## Overview

Aurora is a premium banking-style mobile app focused on UX, navigation, and local data persistence for testing.

Core capabilities:
- Login with demo credentials and improved sign-in UX.
- Dashboard with live balance and recent activity.
- Deposit flow with custom amount form.
- Transfer flow with validation and transaction recording.
- Payments and savings flows.
- Activity history backed by local JSON storage.
- Profile tools including reset test data.

## Tech Stack

- Expo SDK 54
- React Native 0.81
- Expo Router (file-based navigation)
- TypeScript
- expo-file-system for local persistence

## Project Structure

```text
app/
   _layout.tsx
   index.tsx
   home.tsx
   deposit.tsx
   transfer.tsx
   activity.tsx
   cards.tsx
   payments.tsx
   savings.tsx
   profile.tsx
components/
   bottom-nav.tsx
constants/
   bank-theme.ts
data/
   bank-data.ts
```

## Demo Credentials

- Email: demo@app.com
- Password: 123456

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npx expo start
```

3. Run on a specific target if needed

```bash
npm run ios
npm run android
npm run web
```

## Scripts

- npm run start: start Expo
- npm run lint: run lint checks
- npm run reset-project: reset starter project scaffold

## Data Persistence

Bank account data is stored locally as JSON using expo-file-system.

Main file:
- data/bank-data.ts

What is persisted:
- Account name
- Current balance
- Transaction list (income and transfers)

## Routing

All main routes are declared in:
- app/_layout.tsx

Available screens:
- /
- /home
- /deposit
- /transfer
- /activity
- /cards
- /payments
- /savings
- /profile

## Notes

- This project is intended for demo/testing workflows.
- It does not connect to a real banking backend.
- Do not use real credentials or sensitive financial data.
