const PDFDocument = require('pdfkit');

/** Stream a PDF report to an Express response. */
function streamPdf(res, filename, build) {
  const doc = new PDFDocument({ margin: 40, size: 'A4' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  doc.pipe(res);
  build(doc);
  doc.end();
}

function header(doc, title) {
  doc.fontSize(18).text('SmartTech Ltd', { align: 'left' });
  doc.fontSize(12).fillColor('#666').text('Human Resource Management System');
  doc.moveDown(0.5);
  doc.fillColor('#000').fontSize(16).text(title);
  doc.moveTo(40, doc.y + 4).lineTo(555, doc.y + 4).strokeColor('#ccc').stroke();
  doc.moveDown(1);
  doc.fillColor('#000').fontSize(10);
}

function table(doc, columns, rows) {
  const startX = doc.x;
  const widths = columns.map(c => c.width);
  doc.font('Helvetica-Bold').fontSize(10);
  let x = startX;
  columns.forEach((c, i) => { doc.text(c.label, x, doc.y, { width: widths[i], continued: i < columns.length - 1 }); x += widths[i]; });
  doc.moveDown(0.5).font('Helvetica');
  rows.forEach(row => {
    x = startX;
    const y = doc.y;
    columns.forEach((c, i) => {
      const v = row[c.key];
      doc.text(v == null ? '' : String(v), x, y, { width: widths[i], continued: i < columns.length - 1 });
      x += widths[i];
    });
    doc.moveDown(0.3);
  });
}

module.exports = { streamPdf, header, table };
