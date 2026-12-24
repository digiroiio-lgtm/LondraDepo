import { PAGE_GROUP_RULES } from "@/lib/page-group";

/** Consent Mode v2 default shared by the Turkish and English root layouts. */
export const GA_ID = "G-MTYWY5LWCW";
export const STORAGE_KEY = "londradepo_cookie_consent";

/**
 * page_group for GA4's automatic events (page_view, session_start, user_engagement, scroll…), which do not pass
 * through gtag.ts. `gtag('set')` attaches it to every later event; custom events still send their own value.
 * Runs before gtag.js loads, so these history hooks sit inside GA's own: on a client-side navigation the
 * new group is set before GA records the page_view. On the quote page, #from=/… (or ?from=) wins, as in gtag.ts.
 */
const PAGE_GROUP_SCRIPT = `
(function(){
  var R = ${JSON.stringify(PAGE_GROUP_RULES)};
  function grp(path){
    var p = String(path || '/').toLowerCase();
    for (var i = 0; i < R.length; i++) { if (new RegExp(R[i][1]).test(p)) return R[i][0]; }
    return 'other';
  }
  function setFor(href){
    try {
      var u = new URL(href, location.href), from = null;
      var h = u.hash.replace(/^#/, '');
      if (h.indexOf('=') > -1) from = new URLSearchParams(h).get('from');
      if (!from) from = u.searchParams.get('from');
      gtag('set', { page_group: grp(from || u.pathname) });
    } catch(e) {}
  }
  setFor(location.href);
  ['pushState', 'replaceState'].forEach(function(m){
    var orig = history[m];
    history[m] = function(s, t, url){ if (url != null) setFor(url); return orig.apply(this, arguments); };
  });
  window.addEventListener('popstate', function(){ setFor(location.href); });
})();
`;

/**
 * Consent Mode v2 default — runs synchronously before gtag.js loads.
 * Must live in <head> so it executes before any afterInteractive scripts.
 * Reads localStorage to restore consent for returning visitors who already accepted.
 * Advanced Consent Mode: gtag.js loads for everyone; while analytics_storage is denied it sends only
 * cookieless pings (no identifiers stored on the device), which GA4 uses for modelled, aggregate reporting.
 */
export const GA_CONSENT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var _gac = 'denied';
try {
  var _s = localStorage.getItem('${STORAGE_KEY}');
  if (_s) { var _p = JSON.parse(_s); if (_p && _p.decided && _p.analytics) { _gac = 'granted'; } }
} catch(e) {}
gtag('consent', 'default', { analytics_storage: _gac, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', false);
${PAGE_GROUP_SCRIPT}`;
