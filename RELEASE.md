# Feet First: accounts, ads and app store release

This is the step-by-step plan for switching on accounts, earning from ads and getting Feet First into the App Store and Google Play. Do the sections in order. Section 7 has the short version.

Checked December 2026. Prices and rules change, so confirm the details on each official page as you go. This isn't legal or financial advice.

## What's already built into the game

- **Accounts:** players start as guests. The menu has a pill at the top ("Guest · …"). Tapping it opens sign-in with Google or email and password. Progress (Cat Pass points, coats, scenes, cats, best score and daily bests) syncs to the account and merges with guest progress, keeping the higher numbers. There's Sign out, Forgot password and an in-app **Delete account** button, which Apple requires.
- **Rewarded ads:** only in Classic mode, and only if the player chooses to watch:
  - out of lives: "Watch an ad: +1 life, keep going" (once per run)
  - no ability charges: "Watch an ad: +1 ability charge" (once per run)
- The ad code picks the right source automatically: real AdMob video in the phone app, the CrazyGames SDK on CrazyGames, and a 3-second **test ad** everywhere else, including the current website.
- **`config.js`** is the only file you edit to switch things on. **`firestore.rules`** holds the database security rules.

## 0. Before you start

- **Age:** AdMob (Google's ad network for apps) requires you to be 18 or older. If you're under 18, a parent or guardian can apply with their own Google account, and payments go to them. App store developer accounts also need an adult account holder.
- **Costs:**
  - Apple Developer Program: US$99 a year, charged in local currency.
  - Google Play: US$25, once.
  - Firebase (accounts and cloud saves): free to start.
  - AdMob: free.
- **Computer:** you need a computer to build the app. iPhone builds need a Mac with Xcode. Android builds need Android Studio, which runs on Windows, Mac or Linux.
- **Privacy policy:** both stores and AdMob require a privacy policy web page (see section 5).

## 1. Switch on accounts (Firebase, about 20 minutes, free)

1. Go to https://console.firebase.google.com and click **Create a project**. Call it "Feet First". You can turn Google Analytics off.
2. On the project home, click the **Web** icon (`</>`) to add a web app, give it a nickname, and click **Register app**. Firebase shows a `firebaseConfig = { ... }` block. Keep that page open.
3. In the repo, open `config.js` and replace `firebase: null` with your config values:
   ```js
   firebase: {
     apiKey: "…",
     authDomain: "…",
     projectId: "…",
     storageBucket: "…",
     messagingSenderId: "…",
     appId: "…"
   },
   ```
   These values are meant to be public. Your data is protected by the rules in step 7.
4. **Build → Authentication → Get started → Sign-in method:** turn on **Email/Password** and **Google** (pick a support email for Google).
5. **Authentication → Settings → Authorized domains → Add domain:** add `feetfirstgame.online` and `www.feetfirstgame.online` (and `benfoley.github.io` if you still use the old address).
6. **Build → Firestore Database → Create database:** pick a location (Sydney is closest to Queensland) and choose **production mode**.
7. **Firestore → Rules:** delete what's there, paste in the contents of `firestore.rules`, and click **Publish**.
8. Commit `config.js`, or send the config to Claude to commit for you. Then open https://feetfirstgame.online, tap the Guest pill, and sign in.

## 2. Web ads on a game portal (quickest way to test earnings)

The game already runs in a browser, so a portal is the fastest way to find out whether people play it and whether it earns.

- **CrazyGames** (https://developer.crazygames.com): make a developer account, set up your payout method, then create a game and upload a zip of `index.html` + `config.js`. New games start with a *Basic Launch* that has no ads and no earnings. If players stick around, CrazyGames invites you to a *Full Launch*, which needs their SDK and turns on ad revenue share. Only ads served through their SDK are allowed.
  - Feet First already calls the CrazyGames SDK for rewarded ads when it's present. For Full Launch, add their script tag (`<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>`) above the `config.js` line in `index.html`. Their QA will list other required extras, such as gameplay start and stop events and muting sound during ads. Claude can add those.
- **Poki** is invite-only: apply on their developer page and wait.
- Don't add your own ad network to a portal build. Portals only allow their own ads.

## 3. Turn it into a phone app (Capacitor)

The repo already has a ready-made app project in the `app/` folder: Capacitor 9, the AdMob plugin, the app ID `com.benfoley.feetfirst`, and a script that copies the game into the app. The native iPhone and Android projects haven't been generated yet, because they need Node.js 24+ and, for iPhone, a Mac with Xcode.

On your Mac (you need Node.js 24+, and Xcode from the Mac App Store for iPhone):

```sh
git clone https://github.com/benfoley/feet-first
cd feet-first/app
npm install
npm run copy-web
npx cap add ios        # creates app/ios
npx cap add android    # creates app/android (needs Android Studio to build)
npm run ios            # copies the game, syncs, and opens the project in Xcode
```

The iOS project's `Info.plist` already has Google's **test** AdMob app ID (`ca-app-pub-3940256099942544~1458002511`), a tracking-permission message and an SKAdNetwork entry, and `config.js` has Google's test rewarded ad units. Before release, replace the app ID in `app/ios/App/App/Info.plist` (`GADApplicationIdentifier`) and the ad units in `config.js` with your own from AdMob.

In Xcode, choose your Apple developer team under **Signing & Capabilities**, plug in your iPhone, and press Run to try it on your own phone.

Each time the game changes, run `npm run sync` (or `npm run ios`) again from `app/`.

### Real ads in the app (AdMob)

1. Sign up at https://admob.google.com with a Google account. Add your **payment details**, because AdMob won't approve your account or show ads until you do. Approval usually takes up to 24 hours, and occasionally up to 2 weeks.
2. In AdMob, add **two apps** (Android and iOS). For each one, create a **Rewarded** ad unit.
3. Install the plugin in the app project:
   ```sh
   npm install @capacitor-community/admob
   npx cap sync
   ```
   Follow the plugin's README to put your **AdMob app ID** in `AndroidManifest.xml` (Android) and `Info.plist` (iOS). Add the iOS tracking permission text (`NSUserTrackingUsageDescription`), and set up the consent form for players in the EU and UK.
4. Put the two rewarded ad unit IDs in `config.js` under `admob`. Leave `adsTestMode: true` until AdMob approves your apps. Never tap real ads in your own game, because Google can ban you for it.
5. **app-ads.txt:** AdMob gives you a line of text that must be hosted at the root of the developer website you list in the stores. For a GitHub Pages site that means `https://benfoley.github.io/app-ads.txt`, which needs a repo named `benfoley.github.io`. Claude can set that up.
6. AdMob only fully serves ads once the app is published in a supported store and passes AdMob's app review.

### Sign-in inside the app

Email and password sign-in works in the app as it is. Google's sign-in pop-up doesn't work reliably inside an app, so the app build should use the `@capacitor-firebase/authentication` plugin for native Google sign-in (and Sign in with Apple on iPhone, see section 5), then pass the result to the existing Firebase code. Claude can wire this up when you're ready to build.

## 4. Store developer accounts

- **Apple:** https://developer.apple.com/programs/enroll. US$99 a year in local currency. You need an Apple ID with two-factor authentication. As an individual, your legal name shows as the seller.
- **Google Play:** https://play.google.com/console. US$25 once. **Important:** personal accounts created after 13 November 2023 must run a **closed test with at least 12 testers who stay opted in for 14 days in a row** before the app can go public. Line up 15 to 25 friends with Android phones before you start, because people drop out.

## 5. Store rules checklist

- [x] **Account deletion inside the app.** Apple requires apps with sign-up to let people delete their account from within the app. This is already built.
- [ ] **Sign in with Apple on iPhone.** Apple's rule 4.8 says that if you offer a third-party login like Google, you must also offer an equivalent privacy-friendly option. Adding Sign in with Apple to the iOS build is the simplest way to meet it.
- [ ] **Privacy policy page.** Say what you collect: the email address or name from sign-in, game progress stored in Firebase, and the device and advertising data that AdMob uses in the app. Link it in both stores and in AdMob.
- [ ] **Apple App Privacy answers and Google Play Data safety form**, matching the privacy policy.
- [ ] **Age rating questionnaire** in both stores.
- [ ] **Audience choice.** A cartoon cat game appeals to kids. If you target under-13s, much stricter rules apply: Google's Families policy, Apple's Kids category and AdMob's child-directed settings. The simplest route is a general audience (13+), not the Kids category. If you do want kids as players, plan for those rules from day one.
- [ ] **Store listing:** app icon (1024×1024 for Apple, 512×512 for Google), screenshots and a short description.
- [ ] **Paid items later** (premium Cat Pass, coats) must use Apple's and Google's in-app purchase systems.

## 6. Money and business (Australia)

- AdMob pays monthly once your earnings pass the payment threshold. You'll need to verify your identity and address first.
- Earning money from apps can mean getting an ABN, reporting the income for tax, and possibly GST. Talk to an accountant (or a parent, if you're under 18) before you start charging.

## 7. Suggested order

1. Switch on accounts (section 1).
2. Get 5 to 10 friends to playtest the website, and fix what they find confusing.
3. Submit to CrazyGames (section 2) and watch how long people play.
4. Write the privacy policy and set up `app-ads.txt` (sections 3 and 5).
5. Build the Android app, sign up for AdMob, and **start the Google Play 14-day closed test early** (sections 3 and 4).
6. Build the iPhone app with Sign in with Apple and submit to the App Store.
