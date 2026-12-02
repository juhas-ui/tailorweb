export function printQuotation(quotationData) {
  const printWindow = window.open("", "_blank");
  const { garmentName, category, estimatedDays, breakdown } = quotationData;
  const { fabrics, accessories, costs } = breakdown;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Quotation - ${garmentName}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
        .header { text-align: center; border-bottom: 2px solid #222; padding-bottom: 10px; }
        .section-title { font-size: 16px; font-weight: bold; margin-top: 20px; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; font-size: 14px; }
        th { background-color: #f4f4f4; }
        .right { text-align: right; }
        .total-box { margin-top: 20px; text-align: right; font-size: 18px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header">
        <h2>AI TAILOR STUDIO</h2>
        <p>Order Estimate & Material Breakdown</p>
      </div>

      <p><strong>Garment:</strong> ${garmentName} (${category})</p>
      <p><strong>Estimated Production Time:</strong> ${estimatedDays} Days</p>

      <div class="section-title">Required Fabrics</div>
      <table>
        <tr>
          <th>Fabric</th>
          <th>Role</th>
          <th>Width</th>
          <th>Meters Needed</th>
          <th class="right">Est. Cost</th>
        </tr>
        ${fabrics.map(f => `
          <tr>
            <td>${f.name}</td>
            <td>${f.role}</td>
            <td>${f.selectedWidth}</td>
            <td>${f.finalMeters} m</td>
            <td class="right">₹${f.totalCost}</td>
          </tr>
        `).join('')}
      </table>

      <div class="section-title">Accessories & Hardware</div>
      <table>
        <tr>
          <th>Item ID</th>
          <th>Quantity / Meter</th>
          <th class="right">Cost</th>
        </tr>
        ${accessories.map(a => `
          <tr>
            <td>${a.id}</td>
            <td>${a.quantity}</td>
            <td class="right">₹${a.totalCost}</td>
          </tr>
        `).join('')}
      </table>

      <div class="section-title">Cost Summary</div>
      <table>
        <tr><td>Fabric Subtotal</td><td class="right">₹${costs.fabricSubtotal}</td></tr>
        <tr><td>Accessories Subtotal</td><td class="right">₹${costs.accessoriesSubtotal}</td></tr>
        <tr><td>Stitching / Tailoring Charge</td><td class="right">₹${costs.tailoringCharge}</td></tr>
      </table>

      <div class="total-box">
        Estimated Total: ₹${costs.grandTotal}
      </div>

      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}