# OpusAI website

Sixteen static pages plus a "page not found" page. Open `index.html`, or upload this whole folder to any web host. There is no build step and no server.

## Turn on the enquiry form
The form sends each enquiry to the address in `config.js`. To collect enquiries in a Google Sheet:

1. Create a Google Sheet. Open **Extensions > Apps Script** and paste this:

```js
function doPost(e) {
  const p = e.parameter, safe = v => /^[=+\-@]/.test(v || '') ? "'" + v : (v || '');
  SpreadsheetApp.openById('YOUR_SHEET_ID').getSheets()[0].appendRow([new Date(),
    ...[p.programme, p.name, p.who, p.email, p.phone, p.problem, p.portfolio].map(safe)]);
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
```

2. Replace `YOUR_SHEET_ID` with the long code in the sheet's web address.
3. Choose **Deploy > New deployment > Web app**. Run it as yourself, with access for anyone.
4. Copy the web app address into `config.js`.
5. Send one test enquiry and check that it reaches the sheet.

Any form service that accepts a standard form post also works.

## Add real photos and videos
1. Put the file in `media/`.
2. In `media.js`, find its slot, remove the `//` and check the file name. Each slot lists the shot it needs.

## Before launch
- Legal approval for the UG degree wording in `faq.html`, `parents.html`, `ug.html` and `data.js`. Then remove the yellow "Draft wording" note.
- A privacy policy, linked beside the form's consent box.
- GST treatment of the UG fee.
- Practitioner names, partner names and admissions dates.
