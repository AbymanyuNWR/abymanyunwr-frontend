// ============================================
// API INTEGRATION - Connect frontend to Laravel Backend
// ============================================

// API Configuration - Change this to your production URL
const API_CONFIG = {
  baseUrl: (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:')
    ? 'http://localhost:8000/api/v1' 
    : 'https://your-laravel-app.onrender.com/api/v1',
  timeout: 30000
};

// ============================================
// API SERVICE
// ============================================
const ApiService = {
  async request(endpoint, options = {}) {
    const url = `${API_CONFIG.baseUrl}${endpoint}`;
    const config = {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers
      },
      ...options.body && { body: JSON.stringify(options.body) }
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Lead Management
  async submitLead(leadData) {
    return this.request('/leads', {
      method: 'POST',
      body: leadData
    });
  },

  // Newsletter Subscription
  async subscribe(email, name = null) {
    return this.request('/subscribe', {
      method: 'POST',
      body: { email, name, source: 'website' }
    });
  },

  async unsubscribe(email) {
    return this.request('/unsubscribe', {
      method: 'POST',
      body: { email }
    });
  },

  // Booking System
  async createBooking(bookingData) {
    return this.request('/bookings', {
      method: 'POST',
      body: bookingData
    });
  },

  // Analytics
  async trackPageView(pageUrl, pageName = null) {
    return this.request('/track', {
      method: 'POST',
      body: { page_url: pageUrl, page_name: pageName }
    });
  },

  // Get WhatsApp Link
  async getWhatsAppLink(message = '') {
    const data = await this.request(`/whatsapp-link?message=${encodeURIComponent(message)}`);
    return data.link;
  }
};

// ============================================
// FORM HANDLERS
// ============================================
const FormHandlers = {
  // Lead Form Handler
  async handleLeadSubmit(formData) {
    const data = {
      name: formData.get('name') || document.querySelector('[name="name"]')?.value,
      email: formData.get('email') || document.querySelector('[name="email"]')?.value,
      phone: formData.get('phone') || document.querySelector('[name="phone"]')?.value,
      service_interest: formData.get('service_interest') || document.getElementById('service-selector')?.value,
      budget_range: formData.get('budget_range') || document.getElementById('budget-selector')?.value,
      message: formData.get('message') || document.querySelector('[name="message"]')?.value,
      source: 'website'
    };

    try {
      const response = await ApiService.submitLead(data);
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  // Newsletter Form Handler
  async handleSubscribe(email, name = null) {
    try {
      const response = await ApiService.subscribe(email, name);
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  // Booking Form Handler
  async handleBooking(formData) {
    const data = {
      customer_name: formData.get('customer_name'),
      customer_email: formData.get('customer_email'),
      customer_phone: formData.get('customer_phone'),
      booking_date: formData.get('booking_date'),
      booking_time: formData.get('booking_time'),
      service_type: formData.get('service_type') || 'consultation',
      notes: formData.get('notes'),
      whatsapp_message: `Saya ingin booking konsultasi tanggal ${formData.get('booking_date')}`
    };

    try {
      const response = await ApiService.createBooking(data);
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
};

// ============================================
// ANALYTICS TRACKING
// ============================================
const AnalyticsTracker = {
  init() {
    // Track page views
    this.trackPageLoad();
    
    // Track on link clicks
    document.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        this.trackEvent('click', link.href);
      });
    });

    // Track form submissions
    document.querySelectorAll('form').forEach(form => {
      form.addEventListener('submit', () => {
        this.trackEvent('form_submit', form.action);
      });
    });
  },

  async trackPageLoad() {
    try {
      await ApiService.trackPageView(window.location.href, document.title);
    } catch (error) {
      // Silently fail - don't break the site
    }
  },

  async trackEvent(event, value) {
    try {
      await ApiService.trackPageView(window.location.href + `?event=${event}&value=${value}`);
    } catch (error) {
      // Silently fail
    }
  }
};

// ============================================
// UI ENHANCEMENTS
// ============================================
const UIEnhancements = {
  showLoading(button) {
    const originalText = button.innerHTML;
    button.dataset.original = originalText;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    button.disabled = true;
    return originalText;
  },

  resetButton(button) {
    button.innerHTML = button.dataset.original || 'Submit';
    button.disabled = false;
  },

  showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  init() {
    // Add toast styles
    const style = document.createElement('style');
    style.textContent = `
      .toast {
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        padding: 16px 24px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 9999;
        opacity: 0;
        transition: all 0.3s ease;
      }
      .toast.show {
        transform: translateX(-50%) translateY(0);
        opacity: 1;
      }
      .toast-success { border-color: #10B981; color: #10B981; }
      .toast-error { border-color: #EF4444; color: #EF4444; }
    `;
    document.head.appendChild(style);
  }
};

// ============================================
// INITIALIZE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  UIEnhancements.init();
  AnalyticsTracker.init();
});

// ============================================
// EXPORT FOR GLOBAL USE
// ============================================
window.ApiService = ApiService;
window.FormHandlers = FormHandlers;
window.AnalyticsTracker = AnalyticsTracker;