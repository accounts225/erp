# NGB ERP website

The NG Brothers All Company ERP page for Users and Sub users (`index.html`) and their view-only
Target dashboard (`target.html`), served by GitHub Pages so that they open in any browser window.

The pages hold no data. They talk to Google Apps Script, which checks the sign-in (company email
+ a one-time code) and gives each person only their own companies. Do not edit these files by
hand; they are made from the Apps Script pages.
