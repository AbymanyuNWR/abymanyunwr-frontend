/**
 * ============================================
 * DEBUG & ERROR HANDLING UTILITIES
 * DigitalPro Website Debugger
 * ============================================
 */

(function() {
  'use strict';

  // Error tracking
  const errors = [];
  const warnings = [];

  // Console styling
  const styles = {
    info: 'color: #00D9FF; font-size: 14px; font-weight: bold;',
    success: 'color: #10B981; font-size: 14px; font-weight: bold;',
    warning: 'color: #F59E0B; font-size: 14px; font-weight: bold;',
    error: 'color: #EF4444; font-size: 14px; font-weight: bold;',
    section: 'color: #7B2CBF; font-size: 16px; font-weight: bold; background: #1E1E1E; padding: 8px;'
  };

  // Global error handler
  window.onerror = function(message, source, lineno, colno, error) {
    errors.push({
      message,
      source,
      lineno,
      colno,
      time: new Date().toISOString()
    });
    
    console.log(
      `%c[ERROR] ${message}`,
      styles.error,
      `\nSource: ${source}:${lineno}:${colno}`
    );
    
    return false;
  };

  // Unhandled promise rejection handler
  window.onunhandledrejection = function(event) {
    errors.push({
      message: event.reason?.message || 'Unhandled Promise Rejection',
      time: new Date().toISOString()
    });
    
    console.log(
      `%c[UNHANDLED REJECTION] ${event.reason?.message || 'Unknown'}`,
      styles.error
    );
  };

  // Debug logger
  window.Debug = {
    log: function(message, type = 'info') {
      console.log(`%c[${type.toUpperCase()}] ${message}`, styles[type] || styles.info);
    },

    info: function(message) {
      this.log(message, 'info');
    },

    success: function(message) {
      this.log(message, 'success');
    },

    warning: function(message) {
      warnings.push({ message, time: new Date().toISOString() });
      this.log(message, 'warning');
    },

    error: function(message) {
      this.log(message, 'error');
    },

    section: function(title) {
      console.log(`%c=== ${title} ===`, styles.section);
    },

    // Diagnostic report
    report: function() {
      this.section('DIAGNOSTIC REPORT');
      
      console.log('%cEnvironment:', 'font-weight: bold;');
      console.log(`  - URL: ${window.location.href}`);
      console.log(`  - Referrer: ${document.referrer || 'None'}`);
      console.log(`  - User Agent: ${navigator.userAgent.substring(0, 50)}...`);
      
      console.log('%cDependencies:', 'font-weight: bold;');
      console.log(`  - jQuery: ${typeof jQuery !== 'undefined' ? 'Loaded v' + jQuery.fn.jquery : 'Not loaded'}`);
      console.log(`  - Three.js: ${typeof THREE !== 'undefined' ? 'Loaded v' + THREE.REVISION : 'Not loaded'}`);
      console.log(`  - FontAwesome: ${typeof FontAwesome !== 'undefined' ? 'Loaded' : 'Check CSS'}`);
      
      console.log('%cState:', 'font-weight: bold;');
      console.log(`  - Language: ${localStorage.getItem('preferred-lang') || 'en'}`);
      console.log(`  - Subscribed: ${localStorage.getItem('hasSubscribed') || false}`);
      console.log(`  - Cookie Consent: ${localStorage.getItem('cookieConsent') || 'pending'}`);
      
      console.log('%cElements:', 'font-weight: bold;');
      console.log(`  - Navbar: ${document.querySelector('.navbar') ? 'Found' : 'Missing'}`);
      console.log(`  - Hero Canvas: ${document.getElementById('hero-canvas') ? 'Found' : 'Missing'}`);
      console.log(`  - Floating WA: ${document.querySelector('.floating-whatsapp') ? 'Found' : 'Missing'}`);
      
      if (errors.length > 0) {
        console.log('%cErrors:', 'font-weight: bold; color: #EF4444;');
        errors.forEach(e => console.log(`  - ${e.message}`));
      }
      
      if (warnings.length > 0) {
        console.log('%cWarnings:', 'font-weight: bold; color: #F59E0B;');
        warnings.forEach(w => console.log(`  - ${w.message}`));
      }

      this.section('END OF REPORT');
    },

    // Test all features
    test: function() {
      this.section('RUNNING TESTS');

      // Test 1: Core functions exist
      const tests = [
        ['CONFIG defined', typeof CONFIG !== 'undefined'],
        ['state defined', typeof state !== 'undefined'],
        ['loadTranslations function', typeof loadTranslations === 'function'],
        ['initNavbar function', typeof initNavbar === 'function'],
        ['initWhatsApp function', typeof initWhatsApp === 'function'],
        ['initFAQAccordion function', typeof initFAQAccordion === 'function'],
        ['initCounters function', typeof initCounters === 'function'],
        ['switchLanguage function', typeof switchLanguage === 'function'],
        ['ApiService defined', typeof ApiService !== 'undefined']
      ];

      tests.forEach(([name, result]) => {
        console.log(`  ${result ? '✓' : '✗'} ${name}`);
      });

      // Test 2: DOM elements exist
      const domTests = [
        ['.navbar', document.querySelector('.navbar') !== null],
        ['.nav-links', document.querySelector('.nav-links') !== null],
        ['.lang-btn', document.querySelector('.lang-btn') !== null],
        ['#hero-canvas', document.getElementById('hero-canvas') !== null],
        ['.service-selector-bar', document.querySelector('.service-selector-bar') !== null],
        ['.faq', document.querySelector('.faq') !== null],
        ['.floating-whatsapp', document.querySelector('.floating-whatsapp') !== null]
      ];

      console.log('%cDOM Tests:', 'font-weight: bold;');
      domTests.forEach(([name, result]) => {
        console.log(`  ${result ? '✓' : '✗'} ${name}`);
      });

      this.success('Tests completed');
    }
  };

  // Run diagnostics on load
  window.addEventListener('load', function() {
    console.clear();
    window.Debug.section('DIGITALPRO WEBSITE v1.0');
    window.Debug.success('Website loaded successfully');
    
    // Uncomment to run tests automatically:
    // window.Debug.test();
  });

})();