// Main application controller

window.BeautyContestApp = {
  // Application state
  state: {
    user: null,
    activeTab: 'feed',
    photos: [],
    isDarkTheme: false
  },

  // DOM elements
  elements: {
    app: null,
    main: null,
    navigation: null
  },

  // Component instances
  components: {
    telegramAuth: null,
    fairFeed: null,
    topPhotos: null,
    userProfile: null
  },

  // Initialize the application
  init: function() {
    this.elements.app = document.getElementById('app');
    
    // Apply Telegram theme
    Utils.applyTelegramTheme();
    
    // Setup back button handler
    this.setupBackButtonHandler();
    
    // Show authentication screen
    this.showAuth();
  },

  // Setup Telegram back button handler
  setupBackButtonHandler: function() {
    const handleBackButton = () => {
      if (this.state.activeTab !== 'feed') {
        this.setActiveTab('feed');
      } else if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.close();
      }
    };

    window.addEventListener('telegram-back-button', handleBackButton);
  },

  // Update Telegram back button visibility
  updateBackButton: function() {
    if (window.Telegram?.WebApp && this.state.user) {
      const tg = window.Telegram.WebApp;
      
      if (this.state.activeTab === 'feed') {
        tg.BackButton.hide();
      } else {
        tg.BackButton.show();
      }
    }
  },

  // Show authentication screen
  showAuth: function() {
    this.elements.app.innerHTML = '';
    
    const authComponent = window.TelegramAuth.create((user) => {
      this.handleAuth(user);
    });
    
    this.elements.app.appendChild(authComponent);
    this.components.telegramAuth = authComponent;
  },

  // Handle successful authentication
  handleAuth: function(user) {
    this.state.user = user;
    console.log('User authenticated:', user);
    
    // Initialize main app interface
    this.initMainInterface();
    this.updateBackButton();
  },

  // Initialize main app interface
  initMainInterface: function() {
    this.elements.app.innerHTML = '';
    
    // Create main container
    const main = Utils.createElement('main', 'container mx-auto px-4 py-6 max-w-md');
    this.elements.main = main;
    
    // Create navigation
    const navigation = window.MobileNavigation.create(
      this.state.activeTab,
      (tab) => this.setActiveTab(tab),
      this.state.photos.length
    );
    this.elements.navigation = navigation;
    
    this.elements.app.appendChild(main);
    this.elements.app.appendChild(navigation);
    
    // Render initial content
    this.renderContent();
  },

  // Set active tab
  setActiveTab: function(tab) {
    this.state.activeTab = tab;
    this.renderContent();
    this.updateNavigation();
    this.updateBackButton();
  },

  // Update navigation
  updateNavigation: function() {
    if (this.elements.navigation) {
      window.MobileNavigation.update(
        this.elements.navigation,
        this.state.activeTab,
        this.state.photos.length
      );
    }
  },

  // Handle user logout
  handleLogout: function() {
    this.state.user = null;
    this.state.activeTab = 'feed';
    this.state.photos = [];
    
    // Hide back button
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.BackButton.hide();
    }
    
    this.showAuth();
  },

  // Handle photo upload
  handlePhotoUploaded: function(newPhoto) {
    this.state.photos.push(newPhoto);
    this.setActiveTab('feed');
    this.updateComponents();
  },

  // Handle photo update (likes, etc.)
  handleUpdatePhoto: function(photoId, updates) {
    this.state.photos = this.state.photos.map(photo => 
      photo.id === photoId ? { ...photo, ...updates } : photo
    );
    this.updateComponents();
  },

  // Update all components with new data
  updateComponents: function() {
    if (this.components.fairFeed) {
      this.components.fairFeed.update(
        this.state.photos,
        (photoId, updates) => this.handleUpdatePhoto(photoId, updates),
        this.state.user.id
      );
    }
    
    if (this.components.topPhotos) {
      this.components.topPhotos.update(this.state.photos);
    }
    
    if (this.components.userProfile) {
      this.components.userProfile.update(this.state.user, this.state.photos);
    }
    
    this.updateNavigation();
  },

  // Render content based on active tab
  renderContent: function() {
    if (!this.elements.main) return;
    
    this.elements.main.innerHTML = '';
    
    switch (this.state.activeTab) {
      case 'upload':
        this.renderPhotoUpload();
        break;
      case 'top':
        this.renderTopPhotos();
        break;
      case 'profile':
        this.renderUserProfile();
        break;
      case 'feed':
      default:
        this.renderFairFeed();
        break;
    }
  },

  // Render photo upload component
  renderPhotoUpload: function() {
    const uploadComponent = window.PhotoUpload.create(
      (photo) => this.handlePhotoUploaded(photo),
      this.state.user
    );
    
    this.elements.main.appendChild(uploadComponent);
  },

  // Render fair feed component
  renderFairFeed: function() {
    const feedComponent = window.FairFeed.create(
      this.state.photos,
      (photoId, updates) => this.handleUpdatePhoto(photoId, updates),
      this.state.user.id
    );
    
    this.components.fairFeed = feedComponent;
    this.elements.main.appendChild(feedComponent);
  },

  // Render top photos component
  renderTopPhotos: function() {
    const topComponent = window.TopPhotos.create(this.state.photos);
    this.components.topPhotos = topComponent;
    this.elements.main.appendChild(topComponent);
  },

  // Render user profile component
  renderUserProfile: function() {
    const profileComponent = window.UserProfile.create(
      this.state.user,
      this.state.photos,
      () => this.handleLogout()
    );
    
    this.components.userProfile = profileComponent;
    this.elements.main.appendChild(profileComponent);
  }
};