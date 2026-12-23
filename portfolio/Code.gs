// ไฟล์นี้วางใน Google Sheet > ส่วนขยาย > Apps Script
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(['วันเวลา', 'อีเมล', 'ชื่อ', 'นามสกุล']);
  const safe = v => /^[=+\-@]/.test(v || '') ? "'" + v : v;
  const p = e.parameter;
  sheet.appendRow([new Date(), safe(p.email), safe(p.firstname), safe(p.lastname)]);
  return ContentService.createTextOutput(JSON.stringify({result: 'ok'}))
    .setMimeType(ContentService.MimeType.JSON);
}
