# TechStore · Experiment 05

TechStore is a four-page mock electronics store for measuring website traffic with Google Analytics 4 and analysing the results in Python. The notebook is saved with executed **illustrative sample results**. A genuine GA4 export must come from the TechStore property after visitors use the live site.

## 1. Run and publish the storefront

From this folder, run `python -m http.server 8000 --directory docs` and open [the local storefront](http://localhost:8000/). Browse Home, Products, About and Contact. Try the category filter, product details and demo bag. The contact form validates fictional input locally. The storefront has no payment or enquiry delivery service.

The [live TechStore website](https://rohithvairavel-ctrl.github.io/techstore-traffic-analysis/) is published from the project repository. The [public project repository](https://github.com/rohithvairavel-ctrl/techstore-traffic-analysis) uses the `docs/` folder for website files. Under **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/docs`, then save. Verify the address shown by Pages before sharing it. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 2. Configure and verify GA4

Google Analytics requires users to be 18 or older. For a student lab, an eligible instructor can own the property, configure collection, and supply the report CSV and screenshots. [Google Account age requirements](https://support.google.com/accounts/answer/1350409)

1. In Analytics **Admin**, create the TechStore GA4 property. Set its reporting timezone to the one used for the lab.
2. Add a **Web** data stream using the published site URL. Keep **Enhanced measurement** enabled. Open the stream details and copy its **Measurement ID** beginning with `G-`. [GA4 setup guide](https://support.google.com/analytics/answer/14183469)
3. Set `measurementId` in `docs/assets/analytics.js` and commit the change to `main`. Each page loads this shared tag on HTTPS once a valid ID is configured.
4. Open the GitHub Pages site in a browser that permits Analytics. Browse multiple pages and spend enough time on the site for engagement to register. In **Reports → Realtime**, check the page titles and event counts for `page_view`, `session_start` and `user_engagement` when present. Capture the actual Realtime report as verification. [GA4 Realtime guide](https://support.google.com/analytics/answer/9271392)

## 3. Generate genuine visits

Use the following links after the site is published and tracking has been verified. Use fresh browser profiles or separate volunteers for the four acquisition sources so tests do not carry over an existing session. Volunteers can navigate across pages, view details and try the demo bag. Realtime verifies collection. Use the processed acquisition data for calculations.

| Traffic source | Entry link and placement |
| --- | --- |
| Direct | [Open TechStore](https://rohithvairavel-ctrl.github.io/techstore-traffic-analysis/) by entering the clean URL in the address bar. Direct uses no UTM parameters. |
| WhatsApp | Share the [WhatsApp link](https://rohithvairavel-ctrl.github.io/techstore-traffic-analysis/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=experiment05) in the agreed WhatsApp conversation. |
| Instagram | Place the [Instagram link](https://rohithvairavel-ctrl.github.io/techstore-traffic-analysis/?utm_source=instagram&utm_medium=social&utm_campaign=experiment05) in a clickable Instagram placement available to the team. |
| Referral | Place the [referral link](https://rohithvairavel-ctrl.github.io/techstore-traffic-analysis/?utm_source=lab-referral&utm_medium=referral&utm_campaign=experiment05) on a separate lab or project webpage and open it from there. |

Use **Session source** in GA4. The notebook displays `(direct)`, `whatsapp`, `instagram` and `lab-referral` as Direct, WhatsApp, Instagram and Referral. It preserves any additional source labels observed in real data.

## 4. Export the actual analytics CSV

After the standard reports process the visits, use **Explore → Free form** with **Session source** as the row dimension, or customize a detail report where the required fields are available. Use a date range covering the experiment, show all source rows, and select these metrics: **Total users**, **Sessions**, **Engaged sessions**, **Average session duration**, **Bounce rate**, and **Engagement rate**. Export as CSV using the report's download menu or the exploration export control. Keep the raw export and a screenshot of the report. [GA4 export guide](https://support.google.com/analytics/answer/9317657)

The notebook accepts the listed English headers, a metadata preamble and an overall CSV totals row marked `Total`, `Totals`, `Grand Total`, `Overall` or a blank source if unambiguous. If the export layout differs, copy the equivalent columns into a working CSV following `data/sample_traffic.csv`. If the export omits the totals row, add it using a GA4 query or report for the same dates and filters with the Session source dimension removed. Source-level Total users can be left blank. Keep the exact GA4 report-wide Total users value because a user can appear in several sources. Keep the raw export privately and save the working file as `data/actual_traffic.csv`.

Use **Average session duration**, which measures the average duration of a session in seconds. A report-wide duration, when available, takes precedence over the session-weighted source average to avoid rounding drift. The notebook computes engagement and bounce rates from engaged sessions and sessions, and source-level durations are weighted by sessions when source labels are combined. GA4 defines bounce rate as the share of sessions that were unengaged. [GA4 metric definitions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)

## 5. Execute the notebook and interpret the results

- **Colab**. Open `website_traffic_analysis.ipynb` in Colab, upload `data/sample_traffic.csv` through the Files pane and choose **Runtime → Run all**. The notebook accepts the file at the working-directory root after upload.
- **Local**. Install the free dependencies using `python -m pip install pandas matplotlib notebook`. From this folder, open the notebook with `python -m notebook` and run every cell.
- **Live results**. Set `CSV_PATH` to the path of the actual CSV and `DATA_KIND` to `"actual"`. Run all cells and capture the processed GA4 report screenshot alongside the Realtime screenshot. Keep actual analytics files and screenshots outside the public repository unless they are intended for publication.

The sample run writes the report and all four PNGs to `results/sample/`. Direct leads with 20 of 50 sessions (40%). WhatsApp has the longest average session at 120 seconds and the lowest bounce rate at 20%. Overall, 35 sessions were engaged and the average session lasted 105 seconds. The website screenshots are in `screenshots/`.

## Product imagery

The built-in image generator produced `docs/assets/product-grid.png` from a studio photography brief. The four quadrants show graphite headphones under green rim lighting, the same headphones on sage, an off-white mechanical keyboard, and an olive fabric Bluetooth speaker. The brief called for minimalist lighting with no people, branding, lettering, or watermarks.

