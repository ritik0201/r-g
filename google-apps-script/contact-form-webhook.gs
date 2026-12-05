/**
 * R&G Consultancy Services — Contact Inquiry Form Google Apps Script Webhook
 * Target Google Sheet ID: 1qkKXV9210930m8huxQ4TK0SIepQ2h0e5wdeS6maHYZ0
 */

const SPREADSHEET_ID = '1qkKXV9210930m8huxQ4TK0SIepQ2h0e5wdeS6maHYZ0';
const HEADERS = [
  'Timestamp (IST)',
  'Full Name',
  'Company Name',
  'Official Email',
  'Phone Number',
  'Service Interested In',
  'Message',
  'Status',
];

function safeCellText_(value, fallback) {
  const str = String(value || '').trim();
  if (!str) return fallback || '-';
  if (str.charAt(0) === "'") return str;
  // Prefix leading +, =, -, or @ with a single quote so Google Sheets never treats values as formulas
  return /^[+=@-]/.test(str) ? "'" + str : str;
}

function getTargetSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#041533')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse_({
    status: 'ok',
    spreadsheetId: SPREADSHEET_ID,
    message: 'R&G Contact Inquiry Webhook is active.',
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse_({
      status: 'error',
      message: 'Server busy. Please retry submitting your inquiry.',
    });
  }

  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const fullName = safeCellText_(data.fullName, '');
    const companyName = safeCellText_(data.companyName, '-');
    const email = safeCellText_(data.email, '');
    const phone = safeCellText_(data.phone, '-');
    const service = safeCellText_(data.service, '-');
    const message = safeCellText_(data.message, '');

    if (!fullName || !email || !message) {
      return jsonResponse_({
        status: 'error',
        message: 'Required fields missing: fullName, email, and message are required.',
      });
    }

    const sheet = getTargetSheet_();
    const timestampIst = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'dd MMM yyyy, hh:mm:ss a'
    );

    sheet.appendRow([
      timestampIst,
      fullName,
      companyName,
      email,
      phone,
      service,
      message,
      'New',
    ]);

    return jsonResponse_({
      status: 'success',
      row: sheet.getLastRow(),
      message: 'Inquiry recorded in Google Sheet.',
    });
  } catch (err) {
    return jsonResponse_({
      status: 'error',
      message: err && err.message ? err.message : 'Unexpected server error.',
    });
  } finally {
    lock.releaseLock();
  }
}
