"use client";

import React, { useState, useMemo } from "react";
import { Zap, Droplets, Printer, FileText, Layers, Calculator } from "lucide-react";
import {
  UtilityType,
  calculateElectricityBill,
  calculateWaterBill,
} from "@/lib/tariffs";
import OneePrintInvoice from "@/components/OneePrintInvoice";

export default function HomePage() {
  const [utility, setUtility] = useState<UtilityType>("electricity");
  const [consumption, setConsumption] = useState<number>(145);

  // Optional fields for the printed ONEE receipt
  const [customerName, setCustomerName] = useState<string>("MOHAMED ALAMI");
  const [contractNumber, setContractNumber] = useState<string>("402918472");
  const [city, setCity] = useState<string>("Oujda");
  const [billingPeriod, setBillingPeriod] = useState<string>("11/2026");
  const [oldIndex, setOldIndex] = useState<number>(14250);

  const bill = useMemo(() => {
    return utility === "electricity"
      ? calculateElectricityBill(consumption)
      : calculateWaterBill(consumption);
  }, [utility, consumption]);

  const unitLabel = utility === "electricity" ? "kWh" : "m³";
  const maxSlider = utility === "electricity" ? 700 : 60;

  const handleUtilitySwitch = (type: UtilityType) => {
    setUtility(type);
    setConsumption(type === "electricity" ? 145 : 11);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Main Interactive Simulator UI (Hidden during print) */}
      <main className="no-print min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Simulateur de Factures Eau &amp; Électricité
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Calcul basé sur le système des tranches progressives et sélectives au Maroc (ONEE)
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer Facture ONEE</span>
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Controls & Tranche Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            {/* Utility Switcher & Consumption Slider Card */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => handleUtilitySwitch("electricity")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm border transition ${
                    utility === "electricity"
                      ? "bg-amber-50 border-amber-500 text-amber-900"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Électricité (6 Tranches)</span>
                </button>

                <button
                  onClick={() => handleUtilitySwitch("water")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm border transition ${
                    utility === "water"
                      ? "bg-sky-50 border-sky-500 text-sky-900"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Droplets className="w-4 h-4 text-sky-500" />
                  <span>Eau Potable (5 Tranches)</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-slate-400" />
                    <span>Consommation Mensuelle ({unitLabel})</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      max={5000}
                      value={consumption}
                      onChange={(e) => setConsumption(Math.max(0, Number(e.target.value)))}
                      className="w-28 text-right font-mono font-bold text-lg border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    <span className="text-sm font-semibold text-slate-500">{unitLabel}</span>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={maxSlider}
                  value={Math.min(consumption, maxSlider)}
                  onChange={(e) => setConsumption(Number(e.target.value))}
                  className="w-full accent-slate-900 cursor-pointer"
                />

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span>0 {unitLabel}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-semibold ${
                      bill.billingMode === "Progressif"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    Mode : {bill.billingMode}
                  </span>
                  <span>{maxSlider}+ {unitLabel}</span>
                </div>
              </div>
            </section>

            {/* Tranche-by-Tranche Usage Breakdown */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-slate-500" />
                  <span>Détail par Tranche (نظام الأشطر)</span>
                </h2>
                <span className="text-xs text-slate-500">
                  {bill.billingMode === "Progressif"
                    ? "Tarification par paliers"
                    : "Seuil dépassé : tarif unique appliqué"}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase">
                      <th className="py-2.5 font-semibold">Tranche</th>
                      <th className="py-2.5 font-semibold">Intervalle</th>
                      <th className="py-2.5 font-semibold text-right">Volume</th>
                      <th className="py-2.5 font-semibold text-right">Prix Unit.</th>
                      <th className="py-2.5 font-semibold text-right">Sous-total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bill.tranches.map((t) => (
                      <tr key={t.trancheNumber} className="hover:bg-slate-50">
                        <td className="py-3 font-medium text-slate-900">{t.label}</td>
                        <td className="py-3 text-slate-600">{t.range}</td>
                        <td className="py-3 text-right font-mono font-semibold">
                          {t.units} {unitLabel}
                        </td>
                        <td className="py-3 text-right font-mono text-slate-600">
                          {t.unitPrice.toFixed(4)} DH
                        </td>
                        <td className="py-3 text-right font-mono font-semibold text-slate-900">
                          {t.subtotal.toFixed(2)} DH
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Optional ONEE Print Metadata */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Informations Client (Pour l&apos;impression ONEE)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Nom Complet</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">N° Contrat / Police</label>
                  <input
                    type="text"
                    value={contractNumber}
                    onChange={(e) => setContractNumber(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Ville / Direction</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-1.5"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Ancien Index Compteur</label>
                  <input
                    type="number"
                    value={oldIndex}
                    onChange={(e) => setOldIndex(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg px-3 py-1.5 font-mono"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Clean Modern Invoice Preview */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-8">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-slate-700" />
                  <h2 className="text-lg font-bold text-slate-900">Aperçu de la Facture</h2>
                </div>
                <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                  {billingPeriod}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Consommation ({bill.consumption} {unitLabel})</span>
                  <span className="font-mono font-medium text-slate-900">
                    {bill.consumptionSubtotal.toFixed(2)} MAD
                  </span>
                </div>

                {bill.assainissementSubtotal > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Assainissement Liquide</span>
                    <span className="font-mono font-medium text-slate-900">
                      {bill.assainissementSubtotal.toFixed(2)} MAD
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600">
                  <span>Redevance Fixe &amp; Entretien</span>
                  <span className="font-mono font-medium text-slate-900">
                    {bill.fixedFee.toFixed(2)} MAD
                  </span>
                </div>

                {bill.tppan > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Taxe Audiovisuelle (TPPAN)</span>
                    <span className="font-mono font-medium text-slate-900">
                      {bill.tppan.toFixed(2)} MAD
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600">
                  <span>TVA ({(bill.tvaRate * 100).toFixed(0)}%)</span>
                  <span className="font-mono font-medium text-slate-900">
                    {bill.tvaAmount.toFixed(2)} MAD
                  </span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Droit de Timbre</span>
                  <span className="font-mono font-medium text-slate-900">
                    {bill.stampDuty.toFixed(2)} MAD
                  </span>
                </div>

                <div className="border-t border-dashed border-slate-300 pt-4 mt-4 flex justify-between items-baseline">
                  <span className="text-base font-bold text-slate-900">Total TTC à Payer</span>
                  <span className="text-2xl font-extrabold font-mono text-slate-900">
                    {bill.totalTTC.toFixed(2)} <span className="text-sm font-semibold">MAD</span>
                  </span>
                </div>
              </div>

              <button
                onClick={handlePrint}
                className="w-full mt-6 flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimer le Modèle Officiel ONEE</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Print-Only Official ONEE Bilingual Invoice */}
      <OneePrintInvoice
        bill={bill}
        customerName={customerName}
        contractNumber={contractNumber}
        city={city}
        billingPeriod={billingPeriod}
        oldIndex={oldIndex}
      />
    </>
  );
}
