// UserProfile component for user profile page

window.UserProfile = {
  create: function(user, photos, onLogout) {
    const container = Utils.createElement('div', 'pb-20');

    function getRankBadge(rank) {
      if (rank === 1) return { text: '👑 Лидер', color: 'text-yellow-600' };
      if (rank <= 3) return { text: `🏆 Топ-${rank}`, color: 'text-orange-500' };
      if (rank <= 10) return { text: `⭐ Топ-${rank}`, color: 'text-blue-500' };
      return { text: `#${rank}`, color: 'text-muted-foreground' };
    }

    function render() {
      container.innerHTML = '';
      
      const userPhotos = photos.filter(photo => photo.authorId === user.id);
      const totalLikes = userPhotos.reduce((sum, photo) => sum + photo.likes, 0);
      const bestPhoto = userPhotos.length > 0 ? userPhotos.reduce((best, current) => 
        current.likes > best.likes ? current : best
      ) : null;

      // Calculate user ranking
      const userRankings = photos.reduce((acc, photo) => {
        if (photo.authorId) {
          acc[photo.authorId] = (acc[photo.authorId] || 0) + photo.likes;
        }
        return acc;
      }, {});

      const sortedRankings = Object.entries(userRankings)
        .map(([userId, likes]) => ({ userId: Number(userId), likes }))
        .sort((a, b) => b.likes - a.likes);

      const userRank = sortedRankings.findIndex(entry => entry.userId === user.id) + 1;
      const hasPhotos = userPhotos.length > 0;
      const rankBadge = hasPhotos && userRank > 0 ? getRankBadge(userRank) : null;

      renderProfile(userPhotos, totalLikes, bestPhoto, rankBadge, hasPhotos, userRank);
    }

    function renderProfile(userPhotos, totalLikes, bestPhoto, rankBadge, hasPhotos, userRank) {
      // Main profile card
      const profileCard = Utils.createElement('div', 'p-6 mb-6 bg-card border border-border rounded-lg shadow-sm');
      const profileContent = Utils.createElement('div', 'text-center');
      
      // Avatar
      const avatarContainer = Utils.createElement('div', 'w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center');
      
      if (user.photo_url) {
        const avatar = Utils.createImageWithFallback(user.photo_url, user.first_name, 'w-full h-full object-cover');
        avatarContainer.appendChild(avatar);
      } else {
        const userIcon = Utils.createIcon('user', 'w-10 h-10 text-white');
        avatarContainer.appendChild(userIcon);
      }
      
      // User name
      const userName = Utils.createElement('h2', 'mb-1');
      userName.textContent = Utils.formatUserName(user);
      
      profileContent.appendChild(avatarContainer);
      profileContent.appendChild(userName);
      
      // Username
      if (user.username) {
        const username = Utils.createElement('p', 'text-sm text-muted-foreground mb-2');
        username.textContent = `@${user.username}`;
        profileContent.appendChild(username);
      }
      
      // Rank badge
      if (rankBadge) {
        const badge = Utils.createElement('div', `inline-block px-3 py-1 rounded-full bg-muted text-sm mb-4 ${rankBadge.color}`);
        badge.textContent = rankBadge.text;
        profileContent.appendChild(badge);
      }
      
      // Stats grid
      const statsGrid = Utils.createElement('div', 'grid grid-cols-3 gap-4');
      
      const photosStats = Utils.createElement('div', 'text-center');
      const photosValue = Utils.createElement('div', 'text-lg font-medium');
      photosValue.textContent = userPhotos.length;
      const photosLabel = Utils.createElement('div', 'text-xs text-muted-foreground');
      photosLabel.textContent = 'Фото';
      photosStats.appendChild(photosValue);
      photosStats.appendChild(photosLabel);
      
      const likesStats = Utils.createElement('div', 'text-center');
      const likesValue = Utils.createElement('div', 'text-lg font-medium text-red-500');
      likesValue.textContent = totalLikes;
      const likesLabel = Utils.createElement('div', 'text-xs text-muted-foreground');
      likesLabel.textContent = 'Голосов';
      likesStats.appendChild(likesValue);
      likesStats.appendChild(likesLabel);
      
      const rankStats = Utils.createElement('div', 'text-center');
      const rankValue = Utils.createElement('div', 'text-lg font-medium text-yellow-500');
      rankValue.textContent = hasPhotos && userRank > 0 ? `#${userRank}` : '—';
      const rankLabel = Utils.createElement('div', 'text-xs text-muted-foreground');
      rankLabel.textContent = 'Место';
      rankStats.appendChild(rankValue);
      rankStats.appendChild(rankLabel);
      
      statsGrid.appendChild(photosStats);
      statsGrid.appendChild(likesStats);
      statsGrid.appendChild(rankStats);
      
      profileContent.appendChild(statsGrid);
      profileCard.appendChild(profileContent);
      container.appendChild(profileCard);
      
      // Best photo card
      if (bestPhoto) {
        const bestPhotoCard = Utils.createElement('div', 'p-4 mb-6 bg-card border border-border rounded-lg shadow-sm');
        
        const bestPhotoHeader = Utils.createElement('h3', 'mb-3 flex items-center gap-2');
        const starIcon = Utils.createIcon('star', 'w-4 h-4 text-yellow-500');
        const headerText = Utils.createElement('span');
        headerText.textContent = 'Лучшее фото';
        bestPhotoHeader.appendChild(starIcon);
        bestPhotoHeader.appendChild(headerText);
        
        const bestPhotoContent = Utils.createElement('div', 'flex items-center gap-3');
        
        const thumbnail = Utils.createElement('div', 'w-16 h-16 rounded-lg overflow-hidden');
        const image = Utils.createImageWithFallback(bestPhoto.url, 'Лучшее фото', 'w-full h-full object-cover');
        thumbnail.appendChild(image);
        
        const info = Utils.createElement('div', 'flex-1');
        const likesInfo = Utils.createElement('div', 'flex items-center gap-1 text-red-500');
        const heartIcon = Utils.createIcon('heart', 'w-4 h-4');
        const likesText = Utils.createElement('span', 'font-medium');
        likesText.textContent = `${bestPhoto.likes} голосов`;
        
        likesInfo.appendChild(heartIcon);
        likesInfo.appendChild(likesText);
        
        const description = Utils.createElement('p', 'text-sm text-muted-foreground');
        description.textContent = 'Ваша лучшая работа';
        
        info.appendChild(likesInfo);
        info.appendChild(description);
        
        bestPhotoContent.appendChild(thumbnail);
        bestPhotoContent.appendChild(info);
        
        bestPhotoCard.appendChild(bestPhotoHeader);
        bestPhotoCard.appendChild(bestPhotoContent);
        container.appendChild(bestPhotoCard);
      }
      
      // No photos state
      if (!hasPhotos) {
        const noPhotosCard = Utils.createElement('div', 'p-6 mb-6 text-center bg-card border border-border rounded-lg shadow-sm');
        
        const cameraIcon = Utils.createIcon('camera', 'w-12 h-12 text-muted-foreground mx-auto mb-4');
        const title = Utils.createElement('h3', 'mb-2');
        title.textContent = 'Нет загруженных фото';
        const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground mb-4');
        subtitle.textContent = 'Загрузите свое первое фото, чтобы участвовать в конкурсе';
        
        noPhotosCard.appendChild(cameraIcon);
        noPhotosCard.appendChild(title);
        noPhotosCard.appendChild(subtitle);
        container.appendChild(noPhotosCard);
      }
      
      // Statistics card
      const statsCard = Utils.createElement('div', 'p-4 bg-card border border-border rounded-lg shadow-sm');
      const statsTitle = Utils.createElement('h3', 'mb-3');
      statsTitle.textContent = 'Статистика';
      
      const statsList = Utils.createElement('div', 'space-y-3');
      
      const statsItems = [
        { label: 'Загружено фото', value: userPhotos.length },
        { label: 'Получено голосов', value: totalLikes, className: 'text-red-500' },
        { 
          label: 'Позиция в рейтинге', 
          value: hasPhotos && userRank > 0 ? `${userRank} место` : 'Нет в рейтинге',
          className: rankBadge?.color || 'text-muted-foreground'
        }
      ];
      
      if (userPhotos.length > 0) {
        statsItems.push({
          label: 'Среднее голосов за фото',
          value: (totalLikes / userPhotos.length).toFixed(1)
        });
      }
      
      statsItems.forEach(item => {
        const statItem = Utils.createElement('div', 'flex justify-between items-center');
        
        const label = Utils.createElement('span', 'text-sm');
        label.textContent = item.label;
        
        const value = Utils.createElement('span', `text-sm font-medium ${item.className || ''}`);
        value.textContent = item.value;
        
        statItem.appendChild(label);
        statItem.appendChild(value);
        statsList.appendChild(statItem);
      });
      
      statsCard.appendChild(statsTitle);
      statsCard.appendChild(statsList);
      container.appendChild(statsCard);
      
      // Logout button
      const logoutButton = Utils.createElement('button', 'w-full mt-6 flex items-center justify-center gap-2 bg-background border border-border text-foreground rounded-md px-4 py-2 text-sm font-medium hover:bg-accent transition-colors');
      const logoutIcon = Utils.createIcon('log-out', 'w-4 h-4');
      const logoutText = Utils.createElement('span');
      logoutText.textContent = 'Выйти';
      
      logoutButton.appendChild(logoutIcon);
      logoutButton.appendChild(logoutText);
      logoutButton.addEventListener('click', onLogout);
      
      container.appendChild(logoutButton);
      
      Utils.initIcons(container);
    }

    // Public methods
    this.update = function(newUser, newPhotos) {
      user = newUser;
      photos = newPhotos;
      render();
    };

    // Initial render
    render();

    return container;
  }
};