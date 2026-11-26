"use client";

import React, { useState, useMemo } from "react";
import {
  Zap,
  Droplets,
  Printer,
  FileText,
  Layers,
  Calculator,
  HelpCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  UtilityType,
  ELECTRICITY_TIER_RATES,
  WATER_TIER_RATES,
  calculateElectricityBill,
  calculateWaterBill,
} from "@/lib/tariffs";
import { FAQ_ITEMS, SITE_URL, TARGET_CITIES } from "@/lib/seo";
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
              Simulateur de facture eau &amp; électricité au Maroc (ONEE)
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Calculez le montant de votre facture ONEE en dirhams : tarifs par tranches
              progressives et sélectives, assainissement liquide, TPPAN et TVA.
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

        <nav aria-label="Sections du simulateur" className="mb-8 -mt-4">
          <ul className="flex flex-wrap gap-2 text-xs font-medium">
            {[
              { href: "#simulateur", label: "Simulateur" },
              { href: "#tranches-electricite", label: "Tranches électricité" },
              { href: "#tranches-eau", label: "Tranches eau" },
              { href: "#guide", label: "Comment ça marche" },
              { href: "#faq", label: "FAQ" },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-600 hover:border-slate-300 hover:text-slate-900 transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Controls & Tranche Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            {/* Utility Switcher & Consumption Slider Card */}
            <section
              id="simulateur"
              aria-label="Simulateur de consommation"
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
            >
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
        {/* Crawlable SEO content targeting Moroccan queries (French + Arabic) */}
        <section id="guide" aria-labelledby="guide-titre" className="mt-14">
          <h2
            id="guide-titre"
            className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
          >
            Comment est calculée votre facture ONEE au Maroc ?
          </h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                La facture d&apos;électricité et d&apos;eau potable au Maroc repose sur le{" "}
                <strong>système des tranches (نظام الأشطر)</strong> : le prix du kWh et du m³
                augmente à mesure que la consommation mensuelle progresse. Jusqu&apos;à{" "}
                <strong>150 kWh</strong> d&apos;électricité ou <strong>12 m³</strong> d&apos;eau,
                la facturation reste progressive ; au-delà, le tarif sélectif de la tranche
                atteinte s&apos;applique à la consommation relevée sur le compteur.
              </p>
              <p>
                Ce simulateur de facture ONEE ajoute ensuite la redevance fixe, la redevance
                d&apos;assainissement liquide, la TPPAN (taxe audiovisuelle), la TVA (18 % pour
                l&apos;électricité, 7 % pour l&apos;eau) et le droit de timbre de 0,25 DH pour
                obtenir le montant total TTC à payer en dirhams.
              </p>
              <p dir="rtl" lang="ar-MA" className="text-right text-slate-600">
                حاسبة فاتورة الماء والكهرباء بالمغرب: أدخل استهلاكك الشهري بالكيلوواط ساعة أو
                بالمتر المكعب لمعرفة المبلغ الإجمالي بالدرهم حسب نظام الأشطر، مع تفصيل كل شطر
                والرسوم المطبقة (التطهير السائل، الرسم السمعي البصري، الضريبة على القيمة المضافة).
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Estimation gratuite, immédiate et sans inscription</span>
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Total TTC en dirhams (MAD), calculé tranche par tranche.</li>
                <li>Électricité : 6 tranches, du tarif progressif au tarif sélectif.</li>
                <li>Eau potable : 5 tranches avec redevance d&apos;assainissement liquide.</li>
                <li>TPPAN, TVA et droit de timbre inclus dans le total.</li>
                <li>Modèle de facture ONEE bilingue prêt à imprimer (PDF via l&apos;impression).</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Published rate cards, mirrored from the calculation logic */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section
            id="tranches-electricite"
            aria-labelledby="tranches-electricite-titre"
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
          >
            <h2
              id="tranches-electricite-titre"
              className="text-base font-bold text-slate-900 flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Tarifs de l&apos;électricité ONEE (DH par kWh)</span>
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Tranches 1 et 2 : tarif progressif (≤ 150 kWh) · Tranches 3 à 6 : tarif sélectif
              (&gt; 150 kWh).
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2 font-semibold">Tranche</th>
                    <th className="py-2 font-semibold">Consommation</th>
                    <th className="py-2 font-semibold text-right">Prix du kWh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ELECTRICITY_TIER_RATES.map((tier) => (
                    <tr key={tier.tranche} className="hover:bg-slate-50">
                      <td className="py-2.5 font-medium text-slate-900">{tier.label}</td>
                      <td className="py-2.5 text-slate-600">{tier.range}</td>
                      <td className="py-2.5 text-right font-mono">{tier.price.toFixed(4)} DH</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="tranches-eau"
            aria-labelledby="tranches-eau-titre"
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
          >
            <h2
              id="tranches-eau-titre"
              className="text-base font-bold text-slate-900 flex items-center gap-2"
            >
              <Droplets className="w-4 h-4 text-sky-500" />
              <span>Tarifs de l&apos;eau potable ONEE (DH par m³)</span>
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Tranches 1 et 2 : tarif progressif (≤ 12 m³) · Tranches 3 à 5 : tarif sélectif
              (&gt; 12 m³), assainissement inclus.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2 font-semibold">Tranche</th>
                    <th className="py-2 font-semibold">Consommation</th>
                    <th className="py-2 font-semibold text-right">Eau (DH)</th>
                    <th className="py-2 font-semibold text-right">Assain. (DH)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {WATER_TIER_RATES.map((tier) => (
                    <tr key={tier.tranche} className="hover:bg-slate-50">
                      <td className="py-2.5 font-medium text-slate-900">{tier.label}</td>
                      <td className="py-2.5 text-slate-600">{tier.range}</td>
                      <td className="py-2.5 text-right font-mono">{tier.price.toFixed(2)}</td>
                      <td className="py-2.5 text-right font-mono">
                        {(tier.assainissement ?? 0).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* FAQ (same content as the FAQPage structured data) */}
        <section id="faq" aria-labelledby="faq-titre" className="mt-12">
          <h2
            id="faq-titre"
            className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2"
          >
            <HelpCircle className="w-5 h-5 text-slate-500" />
            <span>Questions fréquentes sur la facture ONEE</span>
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group bg-white rounded-xl border border-slate-200 px-5 py-4 shadow-sm"
              >
                <summary className="cursor-pointer font-semibold text-sm text-slate-900 marker:text-slate-400">
                  {item.question}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500">
          <p className="flex items-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>
              Simulateur de facture d&apos;eau et d&apos;électricité utilisé au Maroc, notamment à{" "}
              {TARGET_CITIES.join(", ")}.
            </span>
          </p>
          <p className="mt-2">
            Outil d&apos;estimation indépendant, non affilié à l&apos;ONEE (Office National de
            l&apos;Électricité et de l&apos;Eau Potable). Les barèmes et taxes appliqués sont des
            valeurs de référence : les montants affichés sont indicatifs et ne remplacent pas
            votre facture officielle. Site : {SITE_URL}.
          </p>
        </footer>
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
