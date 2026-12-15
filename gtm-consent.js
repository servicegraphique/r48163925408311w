/* Chargement de GTM uniquement après consentement aux cookies facultatifs. */
(function () {
  'use strict';
  var containerId = 'GTM-53SH7D7F';
  var loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });

  function readPreferences() {
    try {
      var cookie = document.cookie.split(';').map(function (item) { return item.trim(); })
        .find(function (item) { return item.indexOf('user_cookie_preferences=') === 0; });
      return cookie ? JSON.parse(decodeURIComponent(cookie.slice('user_cookie_preferences='.length))) : {};
    } catch (e) { return {}; }
  }
  function update(preferences) {
    var analytics = preferences.analytics === true;
    var marketing = preferences.marketing === true;
    gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: marketing ? 'granted' : 'denied',
      ad_user_data: marketing ? 'granted' : 'denied',
      ad_personalization: marketing ? 'granted' : 'denied'
    });
    if (!loaded && (analytics || marketing)) {
      loaded = true;
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId;
      document.head.appendChild(script);
    }
  }
  window.lpGtmConsent = {
    update: update,
    lead: function () {
      // Conversion publicitaire : ne transmettre ni coordonnées ni réponses.
      if (readPreferences().marketing === true) window.dataLayer.push({ event: 'formulaire_lead' });
    }
  };
  update(readPreferences());
})();
