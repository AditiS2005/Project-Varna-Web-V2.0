# Project Varna: website content

This file is the source of truth for all website copy. Do not add claims, accuracy numbers, medical promises, testimonials or features that are not written here. Anything marked `TODO` is unknown: render it as a visibly disabled or hidden element, never invent a value.

Copy rules from the landing page skill apply: no hyphens inside sentences, sentence case for headings and buttons, no exclamation marks, no filler words.

---

## 1. Site facts

- Name: Project Varna
- What it is: an Android app for skin lesion risk screening that runs fully offline
- Status: Beta
- Price: Free
- Platform: Android 12 and above
- Primary action: Download the APK
- Source code: https://github.com/VedantKulkarni05/Project-Varna
- Project type: Final year B.E. project

### APK details (beta)

- APK link: TODO (GitHub Release not published yet)
- Version: TODO
- File size: TODO
- Minimum Android version: Android 12+
- Current state of the Download button: disabled, labelled "Coming soon". When the GitHub Release goes live, replace it with the real link, version and size, and generate the QR code from that link.
- Beta note: "Varna is in beta. The official APK will be published on GitHub Releases after testing."
- Secondary button while the APK is not live: "View source on GitHub" (links to the repository).

---

## 2. Hero

- Headline: Skin screening that stays on your phone
- Subheadline: Varna checks a photo of a skin lesion on your device and shows a risk level with clear next steps. No internet needed for scanning. No photo is uploaded.
- Primary button: Download APK (beta, coming soon)
- Secondary button: Watch demo
- Proof line: Free, offline, and open source
- Trust chips: Works offline | 8 lesion categories | Zero cloud uploads
- Visual: screen recording of the app (`/public/assets`)

---

## 3. Tagline reveal (large statement, minimum two lines)

Your skin photos never leave your phone.
Scanning, history and comparisons all happen on your device.

---

## 4. Why Varna

- Problem: Getting a skin spot looked at can take weeks, and many people hesitate to send photos of their skin to an online service.
- Idea: Varna gives an early, private risk check on the phone you already carry, then points you to a dermatologist when it matters.
- Positioning: A screening aid for early awareness. It does not diagnose.

---

## 5. Key features (benefit first)

1. **Works fully offline**
   The model runs on your device using TensorFlow Lite with a MobileNetV3 backbone. Scan anywhere, with no connection.

2. **Rejects bad photos before analysis**
   A multilayer gatekeeper checks for skin, blur, structure and uncertain results, so unusable images are caught early instead of producing a misleading score.

3. **8 lesion categories with a risk level**
   Each result maps to one of 8 categories and an overall risk level, using a calibrated decision threshold and fairness aware classification.

4. **Track change over time**
   Compare a baseline scan with a current scan side by side to see how a spot has changed.

5. **A symptom check before every scan**
   Three quick questions (body zone, how long, recent changes) are saved with the photo.

6. **Find a dermatologist**
   One tap GPS search through Google Maps, a city or zip code option, specialty filters, links to accredited registries, and a checklist for preparing your visit.

### Secondary capabilities (small list, optional)

- Camera with torch and 1x or 2x macro zoom
- Body map to mark where the lesion is (front and back)
- Gallery upload as a fallback
- Scan history with filters for risk level, body site and search
- Editable notes on each scan
- Daily streak on the dashboard

---

## 6. Lesion categories

Varna classifies a scan into one of 8 categories.

| Category | Code | Risk level |
|---|---|---|
| Melanoma | MEL | Critical |
| Basal cell carcinoma | BCC | High |
| Squamous cell carcinoma | SCC | High |
| Actinic keratosis | AK | Moderate |
| Melanocytic nevi | NV | Benign |
| Benign keratosis | BKL | Benign |
| Dermatofibroma | DF | Benign |
| Vascular lesions | VASC | Benign |

Note under the table: "The risk level is a screening signal, not a diagnosis. Only a dermatologist can confirm what a lesion is."

---

## 7. How it works (4 steps)

1. **Describe your symptoms.** Answer three short questions about the area.
2. **Scan the lesion.** Use the camera, mark the body zone, or pick a photo from your gallery.
3. **See your risk level.** The result shows a risk breakdown, a confidence score and suggested next steps.
4. **Take action.** Save the scan, compare it later, or find a dermatologist near you.

---

## 8. Privacy

- Section headline: Private by design
- Intro: Varna keeps everything on your phone unless you decide otherwise.
- Points:
  - Zero cloud uploads for scans
  - Photos are stored in app private storage
  - Scan history is saved in a local database on your device
  - Export your data as a JSON file at any time
  - Delete everything permanently, including photos
  - Guest mode lets you scan without an account, and your scans merge into your account if you sign up later
  - Data stays separate between accounts on the same device

---

## 9. App screens to show (from the recording)

Onboarding, dashboard, symptom checker, scan with body map, result, history, compare scans, find a dermatologist, profile and privacy.

Use only frames from the real recording or the supplied screenshots.

---

## 10. Under the hood (for judges and recruiters)

- Tech stack: React Native, Expo, TypeScript, TensorFlow Lite, MobileNetV3, SQLite, Clerk, Vision Camera
- Pipeline in one line: Camera, gatekeeper checks, on device model, result check, risk result, local storage
- Sign in: Clerk handles account creation with email code verification
- Open source: the full code is on GitHub (https://github.com/VedantKulkarni05/Project-Varna)

---

## 11. Download section

- Headline: Get Varna for Android
- Status line: Beta. Free. Android 12 or above.
- Button: Download APK (disabled, "Coming soon" until the release is live)
- Details row: Version TODO | Size TODO | Android 12+
- QR code: TODO (generate from the GitHub Release link once published)
- Install steps (to show once the APK is live):
  1. Download the APK on your Android phone.
  2. Allow "Install unknown apps" for your browser or file manager when asked.
  3. Open the file and tap Install.
- Safety note: "Android may show a warning because the app is installed outside the Play Store. The source code is public so you can check it."
- Fallback while not live: "View source on GitHub"

---

## 12. FAQ

**Does Varna need internet?**
Scanning, history and comparisons work offline. Signing in with an account uses an online service, and guest mode works without one.

**Is this a diagnosis?**
No. Varna is a screening aid that shows a risk level. Only a dermatologist can diagnose a skin condition.

**Where are my photos stored?**
On your phone, in app private storage. Scans are not uploaded to the cloud.

**Is Varna free?**
Yes. It is completely free during beta.

**Which phones does it run on?**
Android 12 and above.

**How do I install the APK?**
Download it, allow installs from your browser or file manager when Android asks, then open the file and tap Install.

**Can I use it without an account?**
Yes. Guest mode lets you scan and keep history. If you create an account later, your guest scans merge into it.

**Can I delete my data?**
Yes. You can export your data as JSON, or erase everything permanently, including photos, from the profile screen.

**What does Varna look for?**
It sorts a photo into 8 categories: melanoma, basal cell carcinoma, squamous cell carcinoma, actinic keratosis, melanocytic nevi, benign keratosis, dermatofibroma and vascular lesions.

**Is the code open source?**
Yes. The source is public on GitHub.

---

## 13. Medical disclaimer (visible banner and in the footer)

Varna is a screening aid and not a substitute for professional medical diagnosis. It cannot confirm or rule out skin cancer. If you notice a new, changing or worrying spot, see a dermatologist.

---

## 14. Team and credits

Final year B.E. Project

- Aditi Gite: LinkedIn TODO
- Aniket Kothawade: LinkedIn TODO
- Vedant Kulkarni: https://www.linkedin.com/in/vedantkulkarni5/
- Yogeshwar Kumbhar: LinkedIn TODO

Project guide: Prof. S. A. Shinde (confirm before publishing)
College: R. H. Sapat COE, Nashik

Source code: https://github.com/VedantKulkarni05/Project-Varna

---

## 15. Footer

- Logo and one line: Offline skin screening for Android
- Links: Features, How it works, Privacy, FAQ, Download
- External: GitHub repository, LinkedIn, Medium (https://vedant-kulkarni.medium.com/), Portfolio (https://vedantkulkarni.vercel.app/)
- Legal: Privacy policy, Terms (pages must exist and be linked)
- Disclaimer line repeated: Varna is a screening aid, not a diagnosis.

---

## 16. SEO

- Title: Project Varna: offline skin lesion screening for Android
- Meta description: Varna is a free Android app that screens skin lesions on your device and shows a risk level. Works offline, with no photo uploads.
- Index: yes (evergreen project page)
- Add FAQ in plain question and answer form (FAQ schema is fine)
