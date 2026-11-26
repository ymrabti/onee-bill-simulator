export type UtilityType = "electricity" | "water";

export interface TrancheDetail {
  trancheNumber: number;
  label: string;
  range: string;
  units: number;
  unitPrice: number;
  subtotal: number;
  isSelective: boolean;
}

export interface BillCalculation {
  utility: UtilityType;
  consumption: number;
  billingMode: "Progressif" | "Sélectif";
  tranches: TrancheDetail[];
  consumptionSubtotal: number;
  assainissementSubtotal: number;
  fixedFee: number;
  tppan: number;
  tvaRate: number;
  tvaAmount: number;
  stampDuty: number;
  totalTTC: number;
}

export interface TierRate {
  tranche: number;
  label: string;
  range: string;
  min?: number;
  max: number;
  price: number;
  assainissement?: number;
}

export const ELECTRICITY_PROGRESSIVE = [
  { tranche: 1, label: "Tranche 1", range: "0 - 100 kWh", min: 0, max: 100, price: 0.9010 },
  { tranche: 2, label: "Tranche 2", range: "101 - 150 kWh", min: 100, max: 150, price: 1.0732 },
];

export const ELECTRICITY_SELECTIVE = [
  { tranche: 3, label: "Tranche 3", range: "151 - 210 kWh", max: 210, price: 1.0732 },
  { tranche: 4, label: "Tranche 4", range: "211 - 310 kWh", max: 310, price: 1.1676 },
  { tranche: 5, label: "Tranche 5", range: "311 - 510 kWh", max: 510, price: 1.3817 },
  { tranche: 6, label: "Tranche 6", range: "> 510 kWh", max: Infinity, price: 1.5958 },
];

export const WATER_PROGRESSIVE = [
  { tranche: 1, label: "Tranche 1 (Sociale)", range: "0 - 6 m³", min: 0, max: 6, price: 2.37, assainissement: 0.80 },
  { tranche: 2, label: "Tranche 2", range: "7 - 12 m³", min: 6, max: 12, price: 7.39, assainissement: 1.85 },
];

export const WATER_SELECTIVE = [
  { tranche: 3, label: "Tranche 3", range: "13 - 20 m³", max: 20, price: 7.39, assainissement: 2.40 },
  { tranche: 4, label: "Tranche 4", range: "21 - 35 m³", max: 35, price: 10.98, assainissement: 3.60 },
  { tranche: 5, label: "Tranche 5", range: "> 35 m³", max: Infinity, price: 11.03, assainissement: 4.50 },
];

/** Full published rate cards, reused by the calculator and the SEO content tables. */
export const ELECTRICITY_TIER_RATES: TierRate[] = [
  ...ELECTRICITY_PROGRESSIVE,
  ...ELECTRICITY_SELECTIVE,
];

export const WATER_TIER_RATES: TierRate[] = [...WATER_PROGRESSIVE, ...WATER_SELECTIVE];

export function calculateElectricityBill(kwh: number): BillCalculation {
  const consumption = Math.max(0, Math.floor(kwh));
  const tranches: TrancheDetail[] = [];
  let consumptionSubtotal = 0;
  let billingMode: "Progressif" | "Sélectif" = "Progressif";

  if (consumption <= 150) {
    billingMode = "Progressif";
    for (const t of ELECTRICITY_PROGRESSIVE) {
      const units = Math.max(0, Math.min(consumption, t.max) - t.min);
      const subtotal = units * t.price;
      consumptionSubtotal += subtotal;
      tranches.push({
        trancheNumber: t.tranche,
        label: t.label,
        range: t.range,
        units,
        unitPrice: t.price,
        subtotal,
        isSelective: false,
      });
    }
  } else {
    billingMode = "Sélectif";
    const matched = ELECTRICITY_SELECTIVE.find((t) => consumption <= t.max) || ELECTRICITY_SELECTIVE[3];
    const subtotal = consumption * matched.price;
    consumptionSubtotal = subtotal;
    tranches.push({
      trancheNumber: matched.tranche,
      label: matched.label,
      range: matched.range,
      units: consumption,
      unitPrice: matched.price,
      subtotal,
      isSelective: true,
    });
  }

  const fixedFee = 22.65;
  const tppan = consumption > 200 ? (consumption <= 300 ? 15.0 : consumption <= 500 ? 30.0 : 50.0) : 0;
  const tvaRate = 0.18;
  const tvaAmount = (consumptionSubtotal + fixedFee) * tvaRate;
  const stampDuty = 0.25;
  const totalTTC = consumptionSubtotal + fixedFee + tppan + tvaAmount + stampDuty;

  return {
    utility: "electricity",
    consumption,
    billingMode,
    tranches,
    consumptionSubtotal,
    assainissementSubtotal: 0,
    fixedFee,
    tppan,
    tvaRate,
    tvaAmount,
    stampDuty,
    totalTTC,
  };
}

export function calculateWaterBill(m3: number): BillCalculation {
  const consumption = Math.max(0, Math.floor(m3));
  const tranches: TrancheDetail[] = [];
  let consumptionSubtotal = 0;
  let assainissementSubtotal = 0;
  let billingMode: "Progressif" | "Sélectif" = "Progressif";

  if (consumption <= 12) {
    billingMode = "Progressif";
    for (const t of WATER_PROGRESSIVE) {
      const units = Math.max(0, Math.min(consumption, t.max) - t.min);
      const subtotal = units * t.price;
      consumptionSubtotal += subtotal;
      assainissementSubtotal += units * t.assainissement;
      tranches.push({
        trancheNumber: t.tranche,
        label: t.label,
        range: t.range,
        units,
        unitPrice: t.price,
        subtotal,
        isSelective: false,
      });
    }
  } else {
    billingMode = "Sélectif";
    const matched = WATER_SELECTIVE.find((t) => consumption <= t.max) || WATER_SELECTIVE[2];
    const subtotal = consumption * matched.price;
    consumptionSubtotal = subtotal;
    assainissementSubtotal = consumption * matched.assainissement;
    tranches.push({
      trancheNumber: matched.tranche,
      label: matched.label,
      range: matched.range,
      units: consumption,
      unitPrice: matched.price,
      subtotal,
      isSelective: true,
    });
  }

  const fixedFee = 12.0;
  const tppan = 0;
  const tvaRate = 0.07;
  const tvaAmount = (consumptionSubtotal + assainissementSubtotal + fixedFee) * tvaRate;
  const stampDuty = 0.25;
  const totalTTC = consumptionSubtotal + assainissementSubtotal + fixedFee + tvaAmount + stampDuty;

  return {
    utility: "water",
    consumption,
    billingMode,
    tranches,
    consumptionSubtotal,
    assainissementSubtotal,
    fixedFee,
    tppan,
    tvaRate,
    tvaAmount,
    stampDuty,
    totalTTC,
  };
}
