# Moroccan Water & Electricity Bill Simulator (ONEE Model)

A complete Next.js + TypeScript + Tailwind CSS application simulating Moroccan tiered utility bills (نظام الأشطر) for Electricity (6 tranches) and Potable Water (5 tranches).

## Features
- **Progressive & Selective Billing Logic**: Automatically switches between progressive billing (<= 150 kWh for Electricity, <= 12 m³ for Water) and selective billing.
- **Tranche-by-Tranche Breakdown**: Granular view of units consumed, unit price (MAD), and subtotal per tier.
- **Clean On-Screen Receipt Preview**: Modern itemized breakdown including fixed fees, Assainissement, TPPAN, and TVA.
- **Official ONEE Print Layout**: Clicking **Imprimer Facture ONEE** formats the printed page into the bilingual French/Arabic ONEE invoice model complete with meter index readings, rubriques table, and detachable bottom payment stub (*Talon de paiement*).

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.
