const STORAGE_KEY = 'opie_attribution_v1';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

let memoryFallback = null;

function readStored() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : memoryFallback;
  } catch {
    return memoryFallback;
  }
}

function writeStored(data) {
  memoryFallback = data;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors (private browsing, disabled storage); memoryFallback keeps SPA attribution.
  }
}

function detectTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

function externalReferrer() {
  try {
    const ref = document.referrer || '';
    if (!ref) return '';
    const refUrl = new URL(ref);
    if (refUrl.origin === window.location.origin) return '';
    return ref;
  } catch {
    return '';
  }
}

/**
 * Capture UTM parameters, landing path, referrer, and timezone on first visit.
 * Uses last-touch group replacement when a subsequent URL carries any UTM tag
 * so fields from unrelated campaigns are never mixed together.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return {};
  const existing = readStored() || {};
  const params = new URLSearchParams(window.location.search);

  const incomingUtms = {};
  let hasIncomingUtm = false;
  for (const key of UTM_KEYS) {
    const value = (params.get(key) || '').trim();
    incomingUtms[key] = value;
    if (value) hasIncomingUtm = true;
  }

  const next = {
    utm_source: hasIncomingUtm ? incomingUtms.utm_source : existing.utm_source || '',
    utm_medium: hasIncomingUtm ? incomingUtms.utm_medium : existing.utm_medium || '',
    utm_campaign: hasIncomingUtm ? incomingUtms.utm_campaign : existing.utm_campaign || '',
    utm_content: hasIncomingUtm ? incomingUtms.utm_content : existing.utm_content || '',
    utm_term: hasIncomingUtm ? incomingUtms.utm_term : existing.utm_term || '',
    referrer: existing.referrer || externalReferrer(),
    landing_path: existing.landing_path || window.location.pathname || '/',
    timezone_name: existing.timezone_name || detectTimezone(),
  };

  writeStored(next);
  return next;
}

export function getAttribution() {
  return captureAttribution();
}
