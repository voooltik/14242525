// TelegramAuth component for Telegram WebApp authentication

window.TelegramAuth = {
  create: function(onAuth) {
    const container = Utils.createElement('div', 'min-h-screen flex items-center justify-center p-4');
    
    this.showLoading = function() {
      container.innerHTML = '';
      
      const card = Utils.createElement('div', 'w-full max-w-sm p-8 text-center bg-card border border-border rounded-lg shadow-sm');
      
      // Header
      const header = Utils.createElement('div', 'mb-6');
      const iconContainer = Utils.createElement('div', 'w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4');
      const starIcon = Utils.createIcon('star', 'w-8 h-8 text-primary-foreground animate-pulse');
      iconContainer.appendChild(starIcon);
      
      const title = Utils.createElement('h1', 'mb-2');
      title.textContent = 'Конкурс Красоты';
      
      const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground');
      subtitle.textContent = 'Подключение к Telegram...';
      
      header.appendChild(iconContainer);
      header.appendChild(title);
      header.appendChild(subtitle);
      
      // Loading spinner
      const spinnerContainer = Utils.createElement('div', 'flex items-center justify-center');
      const spinner = Utils.createElement('div', 'w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin');
      spinnerContainer.appendChild(spinner);
      
      card.appendChild(header);
      card.appendChild(spinnerContainer);
      container.appendChild(card);
      
      Utils.initIcons(card);
    };

    this.showError = function(error, debugInfo = null) {
      container.innerHTML = '';
      
      const isDev = error === 'Режим разработки';
      
      const card = Utils.createElement('div', 'w-full max-w-sm p-8 text-center bg-card border border-border rounded-lg shadow-sm');
      
      // Header
      const header = Utils.createElement('div', 'mb-6');
      const iconContainer = Utils.createElement('div', `w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isDev ? 'bg-yellow-500' : 'bg-destructive'}`);
      const icon = Utils.createIcon(isDev ? 'smartphone' : 'alert-circle', 'w-8 h-8 text-white');
      iconContainer.appendChild(icon);
      
      const title = Utils.createElement('h1', 'mb-2');
      title.textContent = isDev ? 'Режим разработки' : 'Ошибка подключения';
      
      const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground mb-4');
      subtitle.textContent = isDev ? 'Приложение запущено в режиме разработки' : error;
      
      header.appendChild(iconContainer);
      header.appendChild(title);
      header.appendChild(subtitle);
      
      // Actions
      const actionsContainer = Utils.createElement('div', 'space-y-3');
      
      if (isDev) {
        const devButton = Utils.createElement('button', 'w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors');
        const userIcon = Utils.createIcon('user', 'w-4 h-4');
        const buttonText = Utils.createElement('span');
        buttonText.textContent = 'Войти как тестовый пользователь';
        
        devButton.appendChild(userIcon);
        devButton.appendChild(buttonText);
        
        devButton.addEventListener('click', () => {
          const devUser = {
            id: Date.now(),
            first_name: 'Dev',
            last_name: 'User',
            username: 'dev_user'
          };
          onAuth(devUser);
        });
        
        actionsContainer.appendChild(devButton);
      } else {
        const retryButton = Utils.createElement('button', 'w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors');
        const userIcon = Utils.createIcon('user', 'w-4 h-4');
        const buttonText = Utils.createElement('span');
        buttonText.textContent = 'Повторить попытку';
        
        retryButton.appendChild(userIcon);
        retryButton.appendChild(buttonText);
        
        retryButton.addEventListener('click', () => {
          this.initialize(onAuth);
        });
        
        actionsContainer.appendChild(retryButton);
      }
      
      // Debug info
      if (debugInfo) {
        const details = Utils.createElement('details', 'mt-4 text-left');
        const summary = Utils.createElement('summary', 'text-xs text-muted-foreground cursor-pointer');
        summary.textContent = 'Отладочная информация';
        
        const pre = Utils.createElement('pre', 'text-xs text-muted-foreground mt-2 p-2 bg-muted rounded overflow-auto');
        pre.textContent = JSON.stringify(debugInfo, null, 2);
        
        details.appendChild(summary);
        details.appendChild(pre);
        actionsContainer.appendChild(details);
      }
      
      // Footer
      const footer = Utils.createElement('p', 'text-xs text-muted-foreground mt-4');
      footer.textContent = isDev 
        ? 'В production режиме используйте Telegram Mini App'
        : 'Убедитесь, что приложение запущено из Telegram';
      
      card.appendChild(header);
      card.appendChild(actionsContainer);
      card.appendChild(footer);
      container.appendChild(card);
      
      Utils.initIcons(card);
    };

    this.initialize = function(onAuth) {
      this.showLoading();
      
      // Small delay to let Telegram WebApp initialize
      setTimeout(() => {
        try {
          if (window.Telegram?.WebApp) {
            const tg = window.Telegram.WebApp;
            
            const debugInfo = {
              version: tg.version,
              platform: tg.platform,
              colorScheme: tg.colorScheme,
              isExpanded: tg.isExpanded,
              viewportHeight: tg.viewportHeight,
              hasUser: !!tg.initDataUnsafe?.user
            };

            if (tg.initDataUnsafe?.user) {
              console.log('Telegram user found:', tg.initDataUnsafe.user);
              onAuth(tg.initDataUnsafe.user);
            } else {
              this.showError('Данные пользователя недоступны', debugInfo);
            }
          } else if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            this.showError('Режим разработки');
          } else {
            this.showError('Приложение должно запускаться из Telegram');
          }
        } catch (err) {
          console.error('Error initializing Telegram WebApp:', err);
          this.showError('Ошибка инициализации Telegram WebApp');
        }
      }, 100);
    };

    // Initialize immediately
    this.initialize(onAuth);

    return container;
  }
};