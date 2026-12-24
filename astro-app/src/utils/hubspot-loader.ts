/**
 * HubSpot Forms Loader Utility
 * 
 * Ensures the HubSpot forms script is loaded only once across the entire site,
 * and provides a centralized way to initialize forms.
 */

/**
 * Second argument of HubSpot's `onFormSubmitted` callback (forms embed v2).
 * `submissionValues` maps field names (e.g. `email`, `firstname`) to values.
 */
export interface HubSpotSubmittedData {
  redirectUrl?: string;
  submissionValues?: Record<string, unknown>;
}

/**
 * HubSpot passes the form (a jQuery object or the HTMLFormElement, depending
 * on the page) as the first argument. Read field values from the target
 * container instead of relying on its shape.
 */
type HubSpotFormCallback = (form?: unknown) => void;
type HubSpotFormSubmittedCallback = (form?: unknown, data?: HubSpotSubmittedData) => void;

// Type declarations for HubSpot
declare global {
  interface Window {
    __hubspotScriptLoaded?: boolean;
    __hubspotScriptLoading?: boolean;
    __hubspotFormsInitialized?: Record<string, boolean>;
    __hubspotReadyCallbacks?: Array<() => void>;
    hbspt?: {
      forms: {
        create: (options: {
          portalId: string;
          formId: string;
          region?: string;
          target: string | Element;
          cssClass?: string;
          css?: string;
          /** Page to open after the submission. Not together with inlineMessage. */
          redirectUrl?: string;
          /** Text shown in place of the form after the submission. */
          inlineMessage?: string;
          onFormReady?: HubSpotFormCallback;
          /** Runs after client-side validation, before the submission is sent. */
          onFormSubmit?: HubSpotFormCallback;
          /** Runs after HubSpot accepted the submission (not on validation errors). */
          onFormSubmitted?: HubSpotFormSubmittedCallback;
        }) => void;
      };
    };
  }
}

/** Wait until the full page load event so HubSpot does not compete with LCP. */
function afterWindowLoad(): Promise<void> {
  return new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
    } else {
      window.addEventListener('load', () => resolve(), { once: true });
    }
  });
}

function flushHubSpotReadyCallbacks(): void {
  const callbacks = window.__hubspotReadyCallbacks || [];
  window.__hubspotReadyCallbacks = [];
  callbacks.forEach((cb) => cb());
}

/**
 * Load the HubSpot forms script if not already loaded
 * Returns a promise that resolves when the script is ready
 */
export function loadHubSpotScript(): Promise<void> {
  return new Promise((resolve) => {
    // If already loaded, resolve immediately
    if (window.hbspt?.forms) {
      resolve();
      return;
    }

    // If script is already being loaded, add to callback queue
    if (window.__hubspotScriptLoading) {
      window.__hubspotReadyCallbacks = window.__hubspotReadyCallbacks || [];
      window.__hubspotReadyCallbacks.push(resolve);
      return;
    }

    // If script tag already exists (e.g., from Footer), wait for it
    if (window.__hubspotScriptLoaded) {
      waitForHubSpot(resolve);
      return;
    }

    // Check if script tag already exists in DOM
    const existingScript = document.querySelector('script[src*="js.hsforms.net"]');
    if (existingScript) {
      window.__hubspotScriptLoaded = true;
      waitForHubSpot(resolve);
      return;
    }

    window.__hubspotScriptLoading = true;
    window.__hubspotReadyCallbacks = window.__hubspotReadyCallbacks || [];
    window.__hubspotReadyCallbacks.push(resolve);

    void afterWindowLoad().then(() => {
      if (window.hbspt?.forms) {
        window.__hubspotScriptLoading = false;
        flushHubSpotReadyCallbacks();
        return;
      }

      const domScript = document.querySelector('script[src*="js.hsforms.net"]');
      if (domScript || window.__hubspotScriptLoaded) {
        window.__hubspotScriptLoaded = true;
        window.__hubspotScriptLoading = false;
        waitForHubSpot(flushHubSpotReadyCallbacks);
        return;
      }

      const script = document.createElement('script');
      script.src = '//js.hsforms.net/forms/embed/v2.js';
      script.charset = 'utf-8';
      script.async = true;

      script.onload = () => {
        window.__hubspotScriptLoaded = true;
        window.__hubspotScriptLoading = false;

        waitForHubSpot(flushHubSpotReadyCallbacks);
      };

      script.onerror = () => {
        window.__hubspotScriptLoading = false;
        console.error('[HubSpot] Failed to load forms script');
      };

      document.head.appendChild(script);
    });
  });
}

/**
 * Wait for HubSpot's hbspt object to be available
 */
function waitForHubSpot(callback: () => void, maxAttempts = 50): void {
  let attempts = 0;
  
  const check = () => {
    if (window.hbspt?.forms) {
      callback();
    } else if (attempts < maxAttempts) {
      attempts++;
      setTimeout(check, 100);
    } else {
      console.error('[HubSpot] Timed out waiting for hbspt object');
    }
  };
  
  check();
}

/**
 * Initialize a HubSpot form in a specific target element
 */
export interface HubSpotFormOptions {
  portalId: string;
  formId: string;
  region?: string;
  target: string | Element;
  cssClass?: string;
  /**
   * Render plain markup the site's CSS can style, as live does. Without it
   * HubSpot puts a form that has a HubSpot theme in an iframe.
   */
  rawHtml?: boolean;
  /** After the submission: open this URL, or show this text. Unset: as set in HubSpot. */
  redirectUrl?: string;
  inlineMessage?: string;
  onFormReady?: HubSpotFormCallback;
  onFormSubmit?: HubSpotFormCallback;
  onFormSubmitted?: HubSpotFormSubmittedCallback;
}

/**
 * Targets with a form created or on its way. Keyed on the element, not its id:
 * after an Astro view-transition swap a fresh container can reuse the same id,
 * and a call still waiting for the script must not claim it.
 */
const claimedTargets = new WeakSet<Element>();

export async function initHubSpotForm(options: HubSpotFormOptions): Promise<boolean> {
  const { portalId, formId, target } = options;

  if (!portalId || !formId || !target) {
    console.warn('[HubSpot] Missing required form options');
    return false;
  }

  // Resolve the element now, so a later DOM swap cannot redirect this call.
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) {
    console.warn('[HubSpot] Form target not found');
    return false;
  }

  // Skip if this element already has (or is getting) a form
  if (claimedTargets.has(element)) {
    return true;
  }
  claimedTargets.add(element);

  // Load script and wait for it (after window load, so this can outlive a navigation)
  await loadHubSpotScript();

  // The page was swapped while waiting: this element is gone, so do nothing.
  if (!element.isConnected) {
    claimedTargets.delete(element);
    return false;
  }

  if (!window.hbspt?.forms) {
    console.error('[HubSpot] hbspt.forms not available after script load');
    claimedTargets.delete(element);
    return false;
  }

  // HubSpot takes a selector: make sure it resolves to this exact element.
  if (!element.id) {
    element.id = `hs-form-${formId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}-${Math.random().toString(36).slice(2, 8)}`;
  }
  const selector = `#${CSS.escape(element.id)}`;
  if (document.querySelector(selector) !== element) {
    console.warn('[HubSpot] Form target id is not unique');
    claimedTargets.delete(element);
    return false;
  }

  // Also mark the id in the shared map read by the inline loaders
  // (public/scripts/hubspot-forms.js, blog subscribe), so they never create a
  // second form in this element. This module does not read the map.
  window.__hubspotFormsInitialized = window.__hubspotFormsInitialized || {};
  window.__hubspotFormsInitialized[element.id] = true;

  try {
    window.hbspt.forms.create({
      portalId: options.portalId,
      formId: options.formId,
      region: options.region || 'na1',
      target: selector,
      cssClass: options.cssClass || 'hs-form stacked hs-custom-form',
      // An empty `css` is HubSpot's switch for raw HTML.
      ...(options.rawHtml ? { css: '' } : {}),
      ...(options.redirectUrl ? { redirectUrl: options.redirectUrl } : {}),
      ...(options.inlineMessage ? { inlineMessage: options.inlineMessage } : {}),
      onFormReady: options.onFormReady,
      onFormSubmit: options.onFormSubmit,
      onFormSubmitted: options.onFormSubmitted,
    });
    return true;
  } catch (error) {
    console.error('[HubSpot] Error creating form:', error);
    // Release so it can retry
    claimedTargets.delete(element);
    delete window.__hubspotFormsInitialized[element.id];
    return false;
  }
}

/**
 * Initialize all HubSpot forms on the page that have data attributes
 */
export async function initAllHubSpotForms(): Promise<void> {
  const formTargets = document.querySelectorAll<HTMLElement>('.hs-form-target[data-portal-id][data-form-id]');
  
  for (const target of formTargets) {
    const portalId = target.getAttribute('data-portal-id');
    const formId = target.getAttribute('data-form-id');
    const region = target.getAttribute('data-region') || 'na1';
    
    if (portalId && formId && target.id) {
      await initHubSpotForm({
        portalId,
        formId,
        region,
        target: `#${target.id}`,
      });
    }
  }
}

/**
 * Inline script version for use in Astro components
 * This can be used in <script is:inline> blocks
 */
export const hubspotLoaderInlineScript = `
(function() {
  'use strict';
  
  // Skip if already set up
  if (window.__hubspotLoaderSetup) return;
  window.__hubspotLoaderSetup = true;
  
  window.__hubspotFormsInitialized = window.__hubspotFormsInitialized || {};
  window.__hubspotReadyCallbacks = window.__hubspotReadyCallbacks || [];
  
  function waitForHubSpot(callback, maxAttempts) {
    maxAttempts = maxAttempts || 50;
    var attempts = 0;
    
    function check() {
      if (window.hbspt && window.hbspt.forms) {
        callback();
      } else if (attempts < maxAttempts) {
        attempts++;
        setTimeout(check, 100);
      }
    }
    check();
  }
  
  function runAfterWindowLoad(fn) {
    if (document.readyState === 'complete') fn();
    else window.addEventListener('load', fn, { once: true });
  }

  window.__loadHubSpotScript = function(callback) {
    if (window.hbspt && window.hbspt.forms) {
      callback && callback();
      return;
    }
    
    if (window.__hubspotScriptLoading) {
      callback && window.__hubspotReadyCallbacks.push(callback);
      return;
    }
    
    var existingScript = document.querySelector('script[src*="js.hsforms.net"]');
    if (existingScript || window.__hubspotScriptLoaded) {
      window.__hubspotScriptLoaded = true;
      waitForHubSpot(function() {
        callback && callback();
        window.__hubspotReadyCallbacks.forEach(function(cb) { cb(); });
        window.__hubspotReadyCallbacks = [];
      });
      return;
    }
    
    window.__hubspotScriptLoading = true;
    callback && window.__hubspotReadyCallbacks.push(callback);

    runAfterWindowLoad(function() {
      if (window.hbspt && window.hbspt.forms) {
        window.__hubspotScriptLoading = false;
        window.__hubspotReadyCallbacks.forEach(function(cb) { cb(); });
        window.__hubspotReadyCallbacks = [];
        return;
      }

      var existing = document.querySelector('script[src*="js.hsforms.net"]');
      if (existing || window.__hubspotScriptLoaded) {
        window.__hubspotScriptLoaded = true;
        window.__hubspotScriptLoading = false;
        waitForHubSpot(function() {
          window.__hubspotReadyCallbacks.forEach(function(cb) { cb(); });
          window.__hubspotReadyCallbacks = [];
        });
        return;
      }

      var script = document.createElement('script');
      script.src = '//js.hsforms.net/forms/embed/v2.js';
      script.charset = 'utf-8';
      script.async = true;
      
      script.onload = function() {
        window.__hubspotScriptLoaded = true;
        window.__hubspotScriptLoading = false;
        waitForHubSpot(function() {
          window.__hubspotReadyCallbacks.forEach(function(cb) { cb(); });
          window.__hubspotReadyCallbacks = [];
        });
      };
      
      document.head.appendChild(script);
    });
  };
  
  window.__initHubSpotForm = function(options) {
    var targetId = typeof options.target === 'string' 
      ? options.target.replace(/^#/, '') 
      : options.target.id;
    
    if (window.__hubspotFormsInitialized[targetId]) return;
    
    window.__loadHubSpotScript(function() {
      if (!window.hbspt || !window.hbspt.forms) return;
      if (window.__hubspotFormsInitialized[targetId]) return;
      
      window.__hubspotFormsInitialized[targetId] = true;
      
      try {
        window.hbspt.forms.create({
          portalId: options.portalId,
          formId: options.formId,
          region: options.region || 'na1',
          target: typeof options.target === 'string' ? options.target : '#' + options.target.id,
          cssClass: options.cssClass || 'hs-form stacked hs-custom-form',
          onFormReady: options.onFormReady
        });
      } catch (e) {
        delete window.__hubspotFormsInitialized[targetId];
      }
    });
  };
  
  window.__initAllHubSpotForms = function() {
    var targets = document.querySelectorAll('.hs-form-target[data-portal-id][data-form-id]');
    targets.forEach(function(target) {
      var portalId = target.getAttribute('data-portal-id');
      var formId = target.getAttribute('data-form-id');
      var region = target.getAttribute('data-region') || 'na1';
      
      if (portalId && formId && target.id) {
        window.__initHubSpotForm({
          portalId: portalId,
          formId: formId,
          region: region,
          target: '#' + target.id
        });
      }
    });
  };
})();
`;
