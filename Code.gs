const SHEET_NAME = "Pledge Registrations";
const HEADERS = [
  "Timestamp", "Name", "Father Name", "Mother Name", "College",
  "Category", "Course", "Other Details", "Pledge Accepted"
];

// Run setupSheet() once from the Apps Script editor.
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return "Sheet is ready: " + ss.getUrl();
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "";
  if (action === "count") {
    const sheet = getSheet_();
    const count = Math.max(0, sheet.getLastRow() - 1);
    return json_({ success: true, count: count });
  }
  return json_({ success: true, message: "GJIMT Green Pledge API is running." });
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const required = ["name", "fatherName", "motherName", "college", "category"];
    required.forEach(key => {
      if (!String(data[key] || "").trim()) throw new Error("Please complete all required fields.");
    });
    if (data.category === "Student" && !String(data.course || "").trim()) {
      throw new Error("Please select your course.");
    }
    if (data.pledgeAccepted !== true && data.pledgeAccepted !== "true") {
      throw new Error("Please accept the voluntary pledge to submit.");
    }

    const sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      clean_(data.name),
      clean_(data.fatherName),
      clean_(data.motherName),
      clean_(data.college),
      clean_(data.category),
      clean_(data.course),
      clean_(data.otherDetails),
      "Yes"
    ]);
    return json_({ success: true, message: "Pledge registered." });
  } catch (error) {
    return json_({ success: false, message: error.message || "Unable to save registration." });
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    setupSheet();
    sheet = ss.getSheetByName(SHEET_NAME);
  }
  return sheet;
}

function clean_(value) {
  // Prevent spreadsheet formula injection and trim user input.
  const s = String(value || "").trim().slice(0, 150);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(object) {
  return ContentService.createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}
