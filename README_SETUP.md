# GJIMT Green Pledge Website

## Included
- `index.html` — website layout and pledge form
- `style.css` — responsive styling and lightweight animations
- `script.js` — form submission and live registration count
- `Code.gs` — Google Apps Script backend
- `assets/pollution-control-day.webp` — uploaded event poster

## 1. Create the Google Sheet
1. Create a new Google Sheet.
2. Open **Extensions → Apps Script**.
3. Replace the editor contents with `Code.gs`.
4. Save the project.
5. Select `setupSheet` from the function list and click **Run** once. Authorize access.
6. Return to the sheet. A tab named **Pledge Registrations** will be created.

## 2. Deploy the Apps Script
1. In Apps Script, click **Deploy → New deployment**.
2. Select the gear icon and choose **Web app**.
3. Set **Execute as: Me**.
4. Set **Who has access: Anyone** (or the access option approved by your institution).
5. Click **Deploy**, authorize if asked, and copy the Web app URL ending in `/exec`.

The web app must be deployed with permission to write to the spreadsheet. If you edit `Code.gs` later, create a new version from **Deploy → Manage deployments → Edit → New version → Deploy**.

## 3. Connect the website
Open `script.js` and replace:
`PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE`
with your copied `/exec` URL. Save the file.

## 4. Publish the website
Upload the complete project folder (keep the `assets` folder) to a static host such as GitHub Pages, Netlify, or your institute's web server. For GitHub Pages, push these files to a repository and enable Pages for the chosen branch/folder.

## Data collected
Timestamp, participant name, father's name, mother's name, college, category, course (students only), optional other details, and pledge acceptance.

## Important privacy note
Participation is voluntary. Before publishing, have the institution approve the wording and privacy notice. Tell participants who can access the sheet and how the information will be used. Do not make the Google Sheet publicly accessible. The public website displays only the total registration count, not participant details.
