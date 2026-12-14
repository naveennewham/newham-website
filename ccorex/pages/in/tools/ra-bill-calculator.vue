<template>
  <IndiaToolsShell
    slug="ra-bill-calculator"
    seo-title="RA Bill Calculator & RA Bill Format in Excel (India)"
    seo-description="Free running account (RA) bill calculator for contractors in India: previous, this bill and cumulative quantities, GST, TDS, retention, mobilisation advance recovery and net payable, with a free RA bill format in Excel."
    eyebrow="Free calculator · Contractor billing · India"
    h1="RA bill calculator, with a free RA bill format in Excel"
    lead="Enter each BOQ item’s ordered quantity, rate and quantities measured so far. The calculator works out the value of this bill, GST, TDS, retention and advance recovery, and the net amount payable, and flags any item billed beyond the order."
    disclaimer="An estimate to check a bill against. GST rates, TDS, retention and recovery terms depend on your contract and tax position; confirm them with your accountant."
    :nudge="{ title: 'Certifying RA bills on several sites every month?', text: 'DeepPMS checks each running bill against its work order’s quantity and rate before it is certified, and compares BOQ, budget, certified and claimed for every project.' }"
    :cta="{ eyebrow: 'RA bills in DeepPMS', text: 'In DeepPMS every running bill is entered against its order with previous, current and cumulative quantities. Quotes and bills above the zero-cost budget need the MD’s approval, and the certificate shows TDS, retention and the net payable.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsRaBillCalculator />
    <template #method>
      <h3>Quantities</h3>
      <p>For each item: <code>cumulative quantity = previous quantity + this bill quantity</code>. The value of this bill is the quantity measured for this bill × the order rate. The calculator flags an item when the cumulative quantity passes the ordered quantity.</p>
      <h3>Tax and deductions</h3>
      <table>
        <thead><tr><th>Line</th><th>Worked out as</th></tr></thead>
        <tbody>
          <tr><td>GST</td><td>Value of this bill × GST rate</td></tr>
          <tr><td>Income-tax TDS</td><td>Value of this bill (excluding GST) × 1% (individual or HUF) or 2% (others)</td></tr>
          <tr><td>Retention</td><td>Value of this bill × retention %</td></tr>
          <tr><td>Advance recovery</td><td>Value of this bill × recovery %</td></tr>
          <tr><td>GST TDS</td><td>Taxable value × 2%, where the client is a government body that must deduct it</td></tr>
          <tr><td>Net payable</td><td>Value + GST − all deductions</td></tr>
        </tbody>
      </table>
      <h3>Rules behind the defaults</h3>
      <ul>
        <li>TDS on payments to contractors is section 393(1) of the Income-tax Act, 2025 for payments from 1 April 2026 (section 194C of the 1961 Act before that): 1% for an individual or HUF, 2% for others, on the amount excluding GST where GST is shown separately.</li>
        <li>Most works contracts are taxed at 18% GST since 22 September 2025. Check the rate for your contract.</li>
        <li>GST TDS of 2% (1% CGST + 1% SGST, or 2% IGST) applies under section 51 of the CGST Act when the deductor is a notified government body and the contract value is above ₹2.5 lakh.</li>
      </ul>
      <h3>RA bill format in Excel</h3>
      <p>The <a href="/downloads/ra-bill-format-india.xlsx" download>free Excel format</a> has a bill header, the abstract of quantities with previous, this bill and cumulative columns, and a deductions summary with the amount in words. Yellow cells are for you to fill; the rest is calculated.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is an RA bill?', a: 'A running account (RA) bill is an interim bill raised during a construction contract for the work done since the last bill. Each RA bill shows the quantity up to the previous bill, the quantity in this bill and the cumulative quantity for every BOQ item, priced at the contract rate. The last bill is the final bill.' },
  { q: 'What is the difference between an RA bill and a final bill?', a: 'RA bills are part payments made as work progresses, usually monthly or at agreed stages. The final bill is prepared when the work is complete; it settles the final quantities, adjusts earlier RA bills and releases retention according to the contract.' },
  { q: 'How is TDS deducted on an RA bill?', a: 'Income-tax TDS on contractor payments is 1% for an individual or HUF and 2% for others, on the amount excluding GST where GST is shown separately. From 1 April 2026 this is section 393(1) of the Income-tax Act, 2025; it was section 194C of the 1961 Act.' },
  { q: 'What GST applies to an RA bill?', a: 'GST is charged on the value of each RA bill. Most works contracts are taxed at 18% since 22 September 2025, but the rate depends on the work and the contract, so check it with your accountant.' },
  { q: 'What is retention money in an RA bill?', a: 'Retention is a percentage of each bill, often 5 to 10%, that the client holds back as security for defects. It is usually released after completion or at the end of the defects liability period (DLP), as the contract says.' },
  { q: 'How is a mobilisation advance recovered?', a: 'If the contractor received a mobilisation advance, the contract normally says it is recovered as a percentage of each RA bill until it is fully repaid. Enter that percentage in the calculator.' },
  { q: 'When does GST TDS apply?', a: 'GST TDS at 2% under section 51 of the CGST Act applies when the client is a government department, local authority or other notified body and the contract value is above ₹2.5 lakh.' },
  { q: 'Is the RA bill format free?', a: 'Yes. The Excel RA bill format is free to download and use. Nothing you enter in the calculator leaves your browser.' }
]
</script>
