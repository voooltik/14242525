// MobileNavigation component for bottom navigation bar

window.MobileNavigation = {
  create: function(activeTab, onTabChange, photoCount = 0) {
    const navigation = Utils.createElement('div', 'fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50');
    const container = Utils.createElement('div', 'flex items-center justify-around px-2 py-2 max-w-md mx-auto');

    const tabs = [
      { id: 'feed', icon: 'home', label: 'Лента' },
      { id: 'upload', icon: 'upload', label: 'Добавить' },
      { id: 'top', icon: 'trophy', label: 'Топ' },
      { id: 'profile', icon: 'user', label: 'Профиль' }
    ];

    tabs.forEach(tab => {
      const isActive = activeTab === tab.id;
      
      const tabButton = Utils.createElement('button', `flex flex-col items-center gap-1 h-auto py-2 px-3 min-w-0 transition-colors ${
        isActive ? 'text-primary' : 'text-muted-foreground'
      }`);

      // Icon container with badge
      const iconContainer = Utils.createElement('div', 'relative');
      const icon = Utils.createIcon(tab.icon, 'w-5 h-5');
      iconContainer.appendChild(icon);

      // Badge for top tab when there are photos
      if (tab.id === 'top' && photoCount > 0) {
        const badge = Utils.createElement('div', 'absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full');
        iconContainer.appendChild(badge);
      }

      // Label
      const label = Utils.createElement('span', 'text-xs leading-none');
      label.textContent = tab.label;

      tabButton.appendChild(iconContainer);
      tabButton.appendChild(label);

      tabButton.addEventListener('click', () => {
        onTabChange(tab.id);
      });

      container.appendChild(tabButton);
    });

    navigation.appendChild(container);
    Utils.initIcons(navigation);

    return navigation;
  },

  update: function(navigationElement, activeTab, photoCount = 0) {
    const buttons = navigationElement.querySelectorAll('button');
    const tabs = ['feed', 'upload', 'top', 'profile'];

    buttons.forEach((button, index) => {
      const tab = tabs[index];
      const isActive = activeTab === tab;
      
      // Update active state
      button.className = `flex flex-col items-center gap-1 h-auto py-2 px-3 min-w-0 transition-colors ${
        isActive ? 'text-primary' : 'text-muted-foreground'
      }`;

      // Update badge for top tab
      if (tab === 'top') {
        const iconContainer = button.querySelector('.relative');
        const existingBadge = iconContainer.querySelector('.bg-red-500');
        
        if (photoCount > 0 && !existingBadge) {
          const badge = Utils.createElement('div', 'absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full');
          iconContainer.appendChild(badge);
        } else if (photoCount === 0 && existingBadge) {
          existingBadge.remove();
        }
      }
    });
  }
};