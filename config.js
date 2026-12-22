// Feet First settings. See RELEASE.md for how to fill these in.
window.FF_CONFIG = {
  // Accounts: paste the Firebase web app config object here
  // (Firebase console > Project settings > General > Your apps > SDK setup and configuration > Config).
  // These values are meant to be public; your data is protected by firestore.rules.
  // Leave as null to keep accounts switched off (everyone plays as a guest).
  firebase: null,

  // Rewarded video ads in the phone app (AdMob). Paste your rewarded ad unit IDs.
  // On the website these are ignored and a short test ad is shown instead.
  admob: { rewardedAndroid: '', rewardedIos: '' },

  // Keep true until your AdMob account and app are approved, so you only ever see test ads.
  adsTestMode: true
};
