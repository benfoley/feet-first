// Feet First settings. See RELEASE.md for how to fill these in.
window.FF_CONFIG = {
  // Accounts: paste the Firebase web app config object here
  // (Firebase console > Project settings > General > Your apps > SDK setup and configuration > Config).
  // These values are meant to be public; your data is protected by firestore.rules.
  // Leave as null to keep accounts switched off (everyone plays as a guest).
  firebase: {
    apiKey: "AIzaSyCAoHDBDaVIKDck-YY2nOLijKLT6NfA5hg",
    authDomain: "feet-first-game.firebaseapp.com",
    projectId: "feet-first-game",
    storageBucket: "feet-first-game.firebasestorage.app",
    messagingSenderId: "255739226867",
    appId: "1:255739226867:web:389b4e14caf2e6f5dea586",
    measurementId: "G-TJK6MNR471"
  },

  // Rewarded video ads in the phone app (AdMob). Paste your rewarded ad unit IDs.
  // On the website these are ignored and a short test ad is shown instead.
  // These are Google's public TEST ad units. Replace them with your own from AdMob before release.
  admob: {
    rewardedAndroid: 'ca-app-pub-3940256099942544/5224354917',
    rewardedIos: 'ca-app-pub-3940256099942544/1712485313'
  },

  // Keep true until your AdMob account and app are approved, so you only ever see test ads.
  adsTestMode: true
};
