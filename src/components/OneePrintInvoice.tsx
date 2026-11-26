"use client";

import React, { useState, useEffect } from 'react';
import { BillCalculation } from "@/lib/tariffs";

interface OneePrintInvoiceProps {
  bill: BillCalculation;
  customerName: string;
  contractNumber: string;
  city: string;
  billingPeriod: string;
  oldIndex: number;
}

export default function OneePrintInvoice({
  bill,
  customerName,
  contractNumber,
  city,
  billingPeriod,
  oldIndex,
}: OneePrintInvoiceProps) {
  const unit = bill.utility === "electricity" ? "kWh" : "m³";
  const newIndex = oldIndex + bill.consumption;
const [invoiceNumber, setInvoiceNumber] = useState<string>('FAC-2026-000000');
  const [issueDate, setIssueDate] = useState<string>('');

  useEffect(() => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setInvoiceNumber(`FAC-2026-${randomNum}`);
    setIssueDate(new Date().toLocaleDateString('fr-MA'));
  }, []);
  return (
    <div className="print-only font-sans text-black text-xs leading-normal bg-white p-2">
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/demo-watermark.png`}
        alt=""
        aria-hidden="true"
        className="print-watermark"
      />
      {/* Official Bilingual Header */}
      <div className="border-2 border-black p-3 mb-3 flex justify-between items-center">
        <div className="w-1/3">
          <div className="font-bold text-sm uppercase tracking-tight">
            Office National de l&apos;Électricité et de l&apos;Eau Potable
          </div>
          <div className="text-[11px] font-semibold mt-0.5">
            {bill.utility === "electricity" ? "Branche Électricité" : "Branche Eau"}
          </div>
          <div className="text-[10px] mt-1">Direction Régionale : {city || "Oujda"}</div>
        </div>

        <div className="w-1/3 text-center">
          <div className="inline-block border-2 border-black px-4 py-1.5 font-extrabold text-base tracking-widest">
            ONEE
          </div>
          <div className="font-bold text-xs mt-1">
            FACTURE D&apos;ÉNERGIE / EAU
          </div>
          <div className="font-bold text-xs" dir="rtl">
            فاتورة الاستهلاك
          </div>
        </div>

        <div className="w-1/3 text-right" dir="rtl">
          <div className="font-bold text-sm">
            المكتب الوطني للكهرباء والماء الصالح للشرب
          </div>
          <div className="text-[11px] font-semibold mt-0.5">
            {bill.utility === "electricity" ? "قطاع الكهرباء" : "قطاع الماء"}
          </div>
          <div className="text-[10px] mt-1">المديرية الجهوية : {city || "وجدة"}</div>
        </div>
      </div>

      {/* Customer & Contract Info */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="border border-black p-2.5">
          <div className="flex justify-between border-b border-black pb-1 mb-1.5 font-bold">
            <span>RÉFÉRENCES CLIENT</span>
            <span dir="rtl">مراجع الزبون</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="font-semibold">Nom / Raison Sociale :</span>
              <span>{customerName || "CLIENT PARTICULIER"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">N° Contrat / Police :</span>
              <span className="font-mono font-bold">{contractNumber || "402918472"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Tournée / Catégorie :</span>
              <span>Usage Domestique (Basse Tension / Ménage)</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Adresse / Ville :</span>
              <span>{city || "Oujda, Maroc"}</span>
            </div>
          </div>
        </div>

        <div className="border border-black p-2.5">
          <div className="flex justify-between border-b border-black pb-1 mb-1.5 font-bold">
            <span>DONNÉES DE FACTURATION</span>
            <span dir="rtl">معطيات الفوترة</span>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="font-semibold">N° Facture :</span>
              <span className="font-mono">{invoiceNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Mois de Consommation :</span>
              <span>{billingPeriod}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Mode de Facturation :</span>
              <span className="font-bold uppercase">{bill.billingMode}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Date limite de paiement :</span>
              <span className="font-bold">15 du mois suivant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Meter Index Readings Table */}
      <table className="w-full border-collapse border border-black mb-3 text-center text-[11px]">
        <thead>
          <tr className="bg-gray-100 border-b border-black">
            <th className="border-r border-black p-1.5">
              N° Compteur<br /><span className="font-normal">رقم العداد</span>
            </th>
            <th className="border-r border-black p-1.5">
              Ancien Index<br /><span className="font-normal">الدليل القديم</span>
            </th>
            <th className="border-r border-black p-1.5">
              Nouvel Index<br /><span className="font-normal">الدليل الجديد</span>
            </th>
            <th className="border-r border-black p-1.5">
              Différence<br /><span className="font-normal">الفرق</span>
            </th>
            <th className="p-1.5">
              Consommation Facturée<br /><span className="font-normal">الاستهلاك المفوتر</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border-r border-black p-1.5 font-mono">MTR-884120</td>
            <td className="border-r border-black p-1.5 font-mono">{oldIndex}</td>
            <td className="border-r border-black p-1.5 font-mono">{newIndex}</td>
            <td className="border-r border-black p-1.5 font-mono">{bill.consumption}</td>
            <td className="p-1.5 font-bold font-mono">
              {bill.consumption} {unit}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Rubriques Itemized Breakdown */}
      <table className="w-full border-collapse border border-black mb-3 text-[11px]">
        <thead>
          <tr className="bg-gray-100 border-b border-black">
            <th className="border-r border-black p-1.5 text-left">
              Rubriques / البيان
            </th>
            <th className="border-r border-black p-1.5 text-right">
              Quantité ({unit})<br /><span className="font-normal">الكمية</span>
            </th>
            <th className="border-r border-black p-1.5 text-right">
              Prix Unitaire HT<br /><span className="font-normal">سعر الوحدة</span>
            </th>
            <th className="border-r border-black p-1.5 text-right">
              Montant HT (DH)<br /><span className="font-normal">المبلغ بدون رسوم</span>
            </th>
            <th className="border-r border-black p-1.5 text-center">
              Taux TVA<br /><span className="font-normal">نسبة الضريبة</span>
            </th>
            <th className="p-1.5 text-right">
              Montant TVA (DH)<br /><span className="font-normal">مبلغ الضريبة</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {bill.tranches.map((t) => (
            <tr key={t.trancheNumber} className="border-b border-gray-300">
              <td className="border-r border-black p-1.5">
                Consommation {t.label} ({t.range}) - [{t.isSelective ? "Sélectif" : "Progressif"}]
              </td>
              <td className="border-r border-black p-1.5 text-right font-mono">{t.units}</td>
              <td className="border-r border-black p-1.5 text-right font-mono">{t.unitPrice.toFixed(4)}</td>
              <td className="border-r border-black p-1.5 text-right font-mono">{t.subtotal.toFixed(2)}</td>
              <td className="border-r border-black p-1.5 text-center font-mono">{(bill.tvaRate * 100).toFixed(0)}%</td>
              <td className="p-1.5 text-right font-mono">{(t.subtotal * bill.tvaRate).toFixed(2)}</td>
            </tr>
          ))}

          {bill.assainissementSubtotal > 0 && (
            <tr className="border-b border-gray-300">
              <td className="border-r border-black p-1.5">
                Redevance d&apos;Assainissement Liquide / التطهير السائل
              </td>
              <td className="border-r border-black p-1.5 text-right font-mono">{bill.consumption}</td>
              <td className="border-r border-black p-1.5 text-right font-mono">
                {(bill.assainissementSubtotal / Math.max(1, bill.consumption)).toFixed(4)}
              </td>
              <td className="border-r border-black p-1.5 text-right font-mono">{bill.assainissementSubtotal.toFixed(2)}</td>
              <td className="border-r border-black p-1.5 text-center font-mono">7%</td>
              <td className="p-1.5 text-right font-mono">{(bill.assainissementSubtotal * 0.07).toFixed(2)}</td>
            </tr>
          )}

          <tr className="border-b border-gray-300">
            <td className="border-r border-black p-1.5">
              Redevance Fixe &amp; Entretien Compteur / واجب الصيانة والاشتراك
            </td>
            <td className="border-r border-black p-1.5 text-right font-mono">1</td>
            <td className="border-r border-black p-1.5 text-right font-mono">{bill.fixedFee.toFixed(2)}</td>
            <td className="border-r border-black p-1.5 text-right font-mono">{bill.fixedFee.toFixed(2)}</td>
            <td className="border-r border-black p-1.5 text-center font-mono">{(bill.tvaRate * 100).toFixed(0)}%</td>
            <td className="p-1.5 text-right font-mono">{(bill.fixedFee * bill.tvaRate).toFixed(2)}</td>
          </tr>

          {bill.tppan > 0 && (
            <tr className="border-b border-gray-300">
              <td className="border-r border-black p-1.5">
                Taxe Promotion Paysage Audiovisuel (TPPAN) / الرسم السمعي البصري
              </td>
              <td className="border-r border-black p-1.5 text-right font-mono">1</td>
              <td className="border-r border-black p-1.5 text-right font-mono">{bill.tppan.toFixed(2)}</td>
              <td className="border-r border-black p-1.5 text-right font-mono">{bill.tppan.toFixed(2)}</td>
              <td className="border-r border-black p-1.5 text-center font-mono">0%</td>
              <td className="p-1.5 text-right font-mono">0.00</td>
            </tr>
          )}

          <tr>
            <td className="border-r border-black p-1.5">
              Droit de Timbre / واجب التنبر
            </td>
            <td className="border-r border-black p-1.5 text-right font-mono">1</td>
            <td className="border-r border-black p-1.5 text-right font-mono">{bill.stampDuty.toFixed(2)}</td>
            <td className="border-r border-black p-1.5 text-right font-mono">{bill.stampDuty.toFixed(2)}</td>
            <td className="border-r border-black p-1.5 text-center font-mono">0%</td>
            <td className="p-1.5 text-right font-mono">0.00</td>
          </tr>
        </tbody>
      </table>

      {/* Totals Summary Box */}
      <div className="flex justify-end mb-6">
        <div className="w-1/2 border-2 border-black">
          <div className="flex justify-between p-1.5 border-b border-black">
            <span>Total Hors Taxes (HT) :</span>
            <span className="font-mono font-semibold">
              {(bill.totalTTC - bill.tvaAmount).toFixed(2)} DH
            </span>
          </div>
          <div className="flex justify-between p-1.5 border-b border-black">
            <span>Total TVA :</span>
            <span className="font-mono font-semibold">{bill.tvaAmount.toFixed(2)} DH</span>
          </div>
          <div className="flex justify-between p-2 bg-gray-100 font-bold text-sm">
            <span>NET À PAYER (TTC) / الصافي للأداء :</span>
            <span className="font-mono">{bill.totalTTC.toFixed(2)} DH</span>
          </div>
        </div>
      </div>

      {/* Detachable Payment Slip (Talon de paiement) */}
      <div className="border-t-2 border-dashed border-black pt-3 mt-4">
        <div className="text-[10px] text-center mb-2 uppercase tracking-wider">
          ✂ Talon de paiement à joindre obligatoirement à votre règlement / قسيمة الأداء
        </div>
        <div className="border-2 border-black p-3 flex justify-between items-center bg-gray-50">
          <div className="space-y-1 text-[11px]">
            <div className="font-bold">ONEE - {bill.utility === "electricity" ? "Branche Électricité" : "Branche Eau"}</div>
            <div>Contrat N° : <span className="font-mono font-bold">{contractNumber || "402918472"}</span></div>
            <div>Client : {customerName || "CLIENT PARTICULIER"}</div>
            <div>Période : {billingPeriod}</div>
          </div>
          <div className="text-right border-l-2 border-black pl-4">
            <div className="text-[10px] font-semibold uppercase">Montant Net à Payer</div>
            <div className="text-[10px] font-semibold" dir="rtl">المبلغ الواجب أداؤه</div>
            <div className="text-lg font-extrabold font-mono mt-1">
              {bill.totalTTC.toFixed(2)} MAD
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
