// Utility functions for DOM manipulation and helpers

window.Utils = {
  // Create element with classes and attributes
  createElement: function(tag, classes = '', attributes = {}) {
    const element = document.createElement(tag);
    if (classes) {
      element.className = classes;
    }
    Object.keys(attributes).forEach(key => {
      element.setAttribute(key, attributes[key]);
    });
    return element;
  },

  // Create Lucide icon
  createIcon: function(iconName, className = 'w-4 h-4') {
    const iconElement = document.createElement('i');
    iconElement.setAttribute('data-lucide', iconName);
    iconElement.className = className;
    return iconElement;
  },

  // Initialize Lucide icons in container
  initIcons: function(container = document) {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  },

  // Generate unique ID
  generateId: function() {
    return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },

  // Format user name
  formatUserName: function(user) {
    return `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}`;
  },

  // Create image with fallback
  createImageWithFallback: function(src, alt, className) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.className = className;
    
    img.onerror = function() {
      // Create fallback div
      const fallback = Utils.createElement('div', 
        className + ' bg-muted flex items-center justify-center'
      );
      const icon = Utils.createIcon('image', 'w-6 h-6 text-muted-foreground');
      fallback.appendChild(icon);
      img.parentNode.replaceChild(fallback, img);
      Utils.initIcons(fallback);
    };
    
    return img;
  },

  // Shuffle array (Fisher-Yates algorithm)
  shuffleArray: function(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  // Apply Telegram theme
  applyTelegramTheme: function() {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      const isDark = tg.colorScheme === 'dark';
      
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      const themeParams = tg.themeParams;
      if (themeParams.bg_color) {
        document.documentElement.style.setProperty('--tg-theme-bg-color', themeParams.bg_color);
        document.body.style.backgroundColor = themeParams.bg_color;
      }
      if (themeParams.text_color) {
        document.documentElement.style.setProperty('--tg-theme-text-color', themeParams.text_color);
      }
      if (themeParams.secondary_bg_color) {
        document.documentElement.style.setProperty('--tg-theme-secondary-bg-color', themeParams.secondary_bg_color);
      }
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }
  },

  // Event emitter
  EventEmitter: function() {
    this.events = {};
    
    this.on = function(event, callback) {
      if (!this.events[event]) {
        this.events[event] = [];
      }
      this.events[event].push(callback);
    };
    
    this.emit = function(event, data) {
      if (this.events[event]) {
        this.events[event].forEach(callback => callback(data));
      }
    };
    
    this.off = function(event, callback) {
      if (this.events[event]) {
        this.events[event] = this.events[event].filter(cb => cb !== callback);
      }
    };
  }
};