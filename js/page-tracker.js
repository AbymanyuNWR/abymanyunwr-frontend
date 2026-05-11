// ============================================
// PAGE TRACKER - Track clicks, visits, and user interactions
// ============================================

(function() {
  'use strict';

  const PageTracker = {
    sessionId: null,
    pageName: null,
    startTime: Date.now(),
    clickData: [],
    scrollDepth: 0,
    maxScroll: 0,

    init() {
      try {
        this.sessionId = this.generateSessionId();
        this.pageName = this.getPageName();
        
        // Don't block page load - run asynchronously
        setTimeout(() => {
          try { this.trackPageVisit(); } catch(e) {}
        }, 1000);
        
        this.setupEventListeners();
        this.trackScrollDepth();
        this.trackTimeOnPage();
        
        console.log('PageTracker initialized');
      } catch(e) {
        console.warn('PageTracker init failed:', e);
      }
    },

    generateSessionId() {
      try {
        const stored = localStorage.getItem('pt_session_id');
        if (stored) return stored;
        
        const newId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('pt_session_id', newId);
        return newId;
      } catch(e) {
        return 'session_' + Date.now();
      }
    },

    getPageName() {
      const path = window.location.pathname || '';
      const page = path.split('/').pop() || 'index';
      const pageMap = {
        'index.html': 'home',
        'stuck-business.html': 'stuck_business',
        'confused-tech.html': 'confused_tech',
        'limited-budget.html': 'limited_budget',
        'no-time-content.html': 'no_time_content',
        'hard-compete.html': 'hard_compete'
      };
      return pageMap[page] || page.replace('.html', '');
    },

    trackPageVisit() {
      const data = {
        session_id: this.sessionId,
        page_name: this.pageName,
        page_url: window.location.href,
        referrer: document.referrer || 'direct',
        user_agent: navigator.userAgent || '',
        screen_width: screen.width,
        screen_height: screen.height,
        language: navigator.language || '',
        timestamp: new Date().toISOString()
      };

      this.sendTrackingData('/track/visit', data, true);
    },

    setupEventListeners() {
      // Use event delegation but DON'T prevent default behavior
      document.addEventListener('click', (e) => {
        try {
          const target = e.target.closest('a, button, [data-track]');
          if (target) {
            // Track in background - don't block!
            setTimeout(() => {
              try { this.trackClick(target, e); } catch(err) {}
            }, 0);
          }
        } catch(err) {}
      }, true);

      // Form tracking
      setTimeout(() => {
        try {
          document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
              try { this.trackFormSubmit(form); } catch(err) {}
            });
          });
        } catch(e) {}
      }, 500);
    },

    trackClick(element, event) {
      const clickData = {
        session_id: this.sessionId,
        page_name: this.pageName,
        element_tag: element.tagName ? element.tagName.toLowerCase() : 'unknown',
        element_id: element.id || null,
        element_class: element.className || null,
        element_text: element.textContent ? element.textContent.trim().substring(0, 100) : null,
        element_href: element.href || null,
        data_track: element.dataset ? element.dataset.track : null,
        click_x: event ? event.clientX : 0,
        click_y: event ? event.clientY : 0,
        timestamp: new Date().toISOString()
      };

      this.clickData.push(clickData);

      if (this.clickData.length >= 10) {
        this.flushClickData();
      }

      this.sendTrackingData('/track/click', clickData, true);
    },

    trackFormSubmit(form) {
      const formData = {
        session_id: this.sessionId,
        page_name: this.pageName,
        form_id: form.id || null,
        form_action: form.action || null,
        form_method: form.method || null,
        timestamp: new Date().toISOString()
      };

      this.sendTrackingData('/track/form', formData, true);
    },

    trackWhatsAppClick(element) {
      const data = {
        session_id: this.sessionId,
        page_name: this.pageName,
        phone_number: element.dataset ? element.dataset.whatsapp : '6285171690141',
        element_text: element.textContent ? element.textContent.trim() : null,
        timestamp: new Date().toISOString()
      };

      this.sendTrackingData('/track/whatsapp', data, true);
    },

    trackScrollDepth() {
      try {
        window.addEventListener('scroll', () => {
          try {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight <= 0) return;
            
            const scrollPercent = Math.round((scrollTop / docHeight) * 100);

            if (scrollPercent > this.maxScroll) {
              this.maxScroll = scrollPercent;
            }

            if (scrollPercent >= 25 && this.scrollDepth < 25) {
              this.scrollDepth = 25;
              this.sendTrackingData('/track/scroll', { depth: 25, page_name: this.pageName }, true);
            } else if (scrollPercent >= 50 && this.scrollDepth < 50) {
              this.scrollDepth = 50;
              this.sendTrackingData('/track/scroll', { depth: 50, page_name: this.pageName }, true);
            } else if (scrollPercent >= 75 && this.scrollDepth < 75) {
              this.scrollDepth = 75;
              this.sendTrackingData('/track/scroll', { depth: 75, page_name: this.pageName }, true);
            } else if (scrollPercent >= 100 && this.scrollDepth < 100) {
              this.scrollDepth = 100;
              this.sendTrackingData('/track/scroll', { depth: 100, page_name: this.pageName }, true);
            }
          } catch(e) {}
        }, { passive: true });
      } catch(e) {}
    },

    trackTimeOnPage() {
      try {
        window.addEventListener('beforeunload', () => {
          try {
            const timeOnPage = Math.floor((Date.now() - this.startTime) / 1000);
            this.sendTrackingData('/track/time', {
              session_id: this.sessionId,
              page_name: this.pageName,
              seconds: timeOnPage
            }, false);
          } catch(e) {}
        });
      } catch(e) {}
    },

    flushClickData() {
      if (this.clickData.length > 0) {
        this.sendTrackingData('/track/clicks/batch', { clicks: this.clickData }, true);
        this.clickData = [];
      }
    },

    sendTrackingData(endpoint, data, async) {
      try {
        const config = {
          baseUrl: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? 'http://localhost:8000/api/v1' 
            : 'https://your-laravel-app.onrender.com/api/v1'
        };

        const payload = {
          ...data,
          api_key: this.getApiKey()
        };

        if (async) {
          // Fire and forget - don't wait for response
          fetch(`${config.baseUrl}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }).catch(() => {}); // Silently ignore errors
        } else {
          try {
            navigator.sendBeacon(`${config.baseUrl}${endpoint}`, JSON.stringify(payload));
          } catch(e) {}
        }
      } catch(e) {}
    },

    getApiKey() {
      try {
        return localStorage.getItem('pt_api_key') || '';
      } catch(e) {
        return '';
      }
    }
  };

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => PageTracker.init());
  } else {
    PageTracker.init();
  }

  // Export for global use
  window.PageTracker = PageTracker;

})();