# Project Varna website content

Approved content for the rebuilt app launch page. Product facts come from the existing project brief. Do not invent accuracy figures, clinical validation, prices, testimonials, or release details. Shared content and media references are maintained in `src/data/site.js`; engineering content lives in `src/data/engineering.js`. Section-specific presentation copy is in `src/components/launch/sections/`.

## Site facts

- Android skin lesion screening aid for risk awareness
- Final year B.E. capstone project at R. H. Sapat COE, Nashik
- Free forever; Android 12 and above
- Prelaunch: the APK is coming soon
- Primary action: Watch demo
- Public source link is currently unavailable and hidden
- Scanning, history, and comparisons run offline; optional authentication and care search use online services

## Hero

**Eyebrow:** Offline skin screening mobile app

**Headline:** Skin screening that stays on your phone

Screen a skin lesion photo and keep a record on your Android phone. Scans work offline, without photo uploads.

**Action:** Watch demo

**Status:** In development · APK coming soon · Android 12+

**Proof:** Free forever · Works offline · No uploads

The hero shows guided capture from a development build, rather than leading with an unexplained clinical-looking result. Caption: “Take or choose a photo and add context before screening. Varna is an awareness aid, not a diagnosis.” Example results remain in the gallery with their percentage explanation.

## Why Varna

**Headline:** A starting point for a spot you’ve noticed.

Keep a photo and notes, understand the app’s screening signal, and bring a record to a dermatologist. Varna supports awareness while you seek professional evaluation.

## Benefits

**Headline:** What you can do with Varna

- **Start with a better photo:** Use the guided camera or your gallery. Photo quality checks and three short questions add useful context before screening.
- **Understand the screening signal:** Review a risk level, a breakdown across eight lesion categories, and suggested next steps.
- **Return to your records:** Save scans and notes on your phone. Compare a baseline photo with a later scan, side by side.
- **Find professional care:** Find dermatologists through Google Maps, search by city or zip code, and prepare for your appointment.

## How it works

1. **Describe.** Answer three short questions about the spot, its location, and any recent changes.
2. **Capture.** Use the guided camera, mark the body zone, or choose a photo from your gallery.
3. **Understand.** See the screening risk level, result breakdown, and suggested next steps.
4. **Take action.** Save the scan, compare it later, or find a dermatologist near you.

## App screens

- **Guided capture:** Camera framing, macro zoom, and body zone selection. (`/assets/appScreenshots/ScanSkinScreen.png`)
- **Risk awareness:** A screening result with a breakdown and suggested next steps. (`/assets/appScreenshots/ScanResult.png`)
- **Quality checks:** A clear prompt to retake unsuitable photos. (`/assets/appScreenshots/GatekeeperRejection.png`)
- **Find care:** Open Google Maps to find care and prepare for your visit. (`/assets/appScreenshots/FindDermatsNearMe.png`)
- **Your data controls:** Profile, export, and local data management. (`/assets/appScreenshots/ProfileScreen.png`)

The gallery shows all five screen selectors, previous/next controls, and a screen count. The selected description stays visible on mobile. Result percentages are explained next to the example. Screens illustrate a development build and do not establish clinical accuracy. Dashboard and history images with conflicting risk labels are not featured until updated.

Before the care screenshot, distinguish **Available now · External search** (“Nearby care and city or zip code searches open Google Maps.”) from **Planned · Not available yet** (“Direct in-app booking and provider API integrations shown in the screenshot are Stage II plans, not available in the current development build.”). Keep this distinction explicit until the screenshot is replaced and the functionality is verified.

## Tagline

A record to come back to.

A conversation to take forward.

## Privacy

**Headline:** What stays on your phone

- **No scan uploads:** Your lesion photos are processed on your phone.
- **Stored on your device:** Photos stay in app private storage. Scan history and notes use a local database.
- **Yours to export or delete:** Export your records as JSON or permanently erase scans, photos, and notes.
- **An account is optional:** Guest mode supports offline scanning and history. Guest scans merge if you create an account later.

Clerk handles optional account authentication. Data remains separate between accounts. Website analytics are described separately in the privacy policy. Fonts are served directly with the website.

## Lesion categories

**Headline:** What the labels mean

Category and risk labels describe the model’s output. A confidence percentage is not a measure of clinical accuracy. All eight categories remain available inside “Explore the eight categories”, collapsed by default. The tier cards use neutral backgrounds and informational or warning icons, without approval checkmarks.

| Category | Code | Risk level |
| --- | --- | --- |
| Melanoma | MEL | Critical |
| Basal cell carcinoma | BCC | High |
| Squamous cell carcinoma | SCC | High |
| Actinic keratosis | AK | Moderate |
| Melanocytic nevi | NV | Benign |
| Benign keratosis | BKL | Benign |
| Dermatofibroma | DF | Benign |
| Vascular lesions | VASC | Benign |

The risk level is a screening signal, not a diagnosis. Only a dermatologist can confirm what a lesion is. Varna cannot confirm or rule out skin cancer.

## Under the hood

**Headline:** From photo to result. One local pipeline.

A photo passes through quality checks and on device inference before it becomes a local record.

Capture (Camera or gallery) → Check (Photo quality gatekeeper) → Screen (On device model) → Review (Result check and risk level) → Keep (Local storage)

Each stage is selectable and explains its role. Mobile uses a compact stepper; “Technical details” is collapsed by default. Technologies are grouped by responsibility: the app (React Native, Expo, TypeScript, Vision Camera), screening engine (TensorFlow Lite, MobileNetV3), records (SQLite), and optional online sign in (Clerk).

Provide measured evaluation methods and device benchmarks before adding performance, calibration, fairness, or accuracy claims.

## Team

**Headline:** Meet the people behind Varna.

- Vedant Kulkarni · https://github.com/VedantKulkarni05 · https://www.linkedin.com/in/vedantkulkarni5/
- Aditi Gite · https://github.com/AditiS2005
- Aniket Kothawade · https://github.com/Aniket-515
- Yogeshwar Kumbhar · https://github.com/yogeshwar0303

Unconfirmed roles, guide names, portraits, and missing profile links are omitted.

## FAQ

### Does Varna need internet?

Scanning, history, and comparisons work offline. Signing in uses an online service. Guest mode works without an account.

### Is this a diagnosis?

No. Varna is a screening aid for risk awareness. It cannot confirm or rule out skin cancer. Only a dermatologist can diagnose a skin condition.

### Where are my photos stored?

On your phone, in app private storage. Scans are not uploaded to the cloud.

### Is Varna free?

Yes. Varna is free and will always stay free.

### Which phones does it run on?

Android 12 and above.

### How do I install the APK?

The beta APK is coming soon. Download details and installation instructions will appear here when the release is available.

### Can I use it without an account?

Yes. Guest mode lets you scan and keep history. If you create an account later, your guest scans merge into it. Records stay separate between accounts on the same device.

### Can I delete my data?

Yes. Export your records as JSON or permanently erase scans, photos, and notes from the profile screen.

### What does Varna look for?

It sorts a photo into eight categories: melanoma, basal cell carcinoma, squamous cell carcinoma, actinic keratosis, melanocytic nevi, benign keratosis, dermatofibroma, and vascular lesions.

### Where can I find the source code?

The public source link is currently unavailable. It will appear on this page when access is available.

## Download

**Headline:** Varna is on its way.

Free forever. No account needed to scan. The Android APK is coming soon. Status: In development.

Keep download instructions hidden until a release has an HTTPS URL, version, and size. The current action remains Watch demo. Do not invent a release date.

## Privacy policy

### Photos and screening

Varna processes lesion photos on your Android phone using TensorFlow Lite. Photos and symptom records are stored in app private storage. Lesion images are not uploaded for screening.

### Optional accounts

Guest mode works without registration. If you create an account, Clerk handles authentication using your name and email address. Signing in requires an internet connection; your scans remain on your device.

### Your records

Scan history and notes are stored locally with SQLite. Export records as JSON or permanently erase scans, photos, and notes from the profile screen. Records stay separate between accounts on the same device.

### This website

This website uses Vercel Web Analytics to understand page visits and serves its fonts directly with the website. Website analytics are separate from the Android app’s local photo processing. External links and services have their own privacy policies.

## Terms of service

### Project and beta status

Project Varna is a final year Bachelor of Engineering capstone project at R. H. Sapat COE, Nashik. It is free and will always stay free. The beta APK is not yet available from this website.

### Screening limitations

Varna is a screening aid intended for risk awareness. It is not a substitute for professional medical diagnosis and cannot confirm or rule out skin cancer or any dermatological condition.

### Professional evaluation

Do not delay professional evaluation because of an app result. If you notice a new, changing, or worrying spot, consult a dermatologist. Product screenshots illustrate a development build and do not establish clinical accuracy.

## SEO

Evergreen project page: index.

**Title:** Project Varna: offline skin lesion screening for Android

**Description:** Varna screens skin lesion photos on your Android phone and shows a risk level. Scanning works offline, with no photo uploads. Free forever.

FAQ structured data is generated from the same answers as the interface. Set the final HTTPS origin in `site.domain` to enable canonical and absolute social image URLs.
