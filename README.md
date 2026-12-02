# NGB ERP website and app (v10.0)

The NG Brothers All Company ERP page for Users and Sub users (`index.html`) and their view-only
Target dashboard (`target.html`), served by GitHub Pages so that they open in any browser window.
From v10.0 the same link is also the **app**: on a phone "Install app" (Android) or Share › Add to
Home Screen (iPhone); on a laptop Chrome or Edge › Install. No store, no .exe.

The pages hold no data, and the app keeps none: `sw.js` only shows `offline.html` when there is no
internet. Everything is read from Google Apps Script, which checks the login (company email + own
password; the first time a one-time code) and gives each person only their own companies. Do not
edit these files by hand; they are made from the Apps Script pages (make_web_v10.py).
