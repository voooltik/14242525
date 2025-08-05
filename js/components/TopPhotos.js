// TopPhotos component for displaying leaderboard

window.TopPhotos = {
  create: function(photos) {
    const container = Utils.createElement('div', 'pb-20');

    function getPositionIcon(index) {
      const iconContainer = Utils.createElement('div', 'flex-shrink-0');
      
      switch (index) {
        case 0:
          const crownIcon = Utils.createIcon('crown', 'w-5 h-5 text-yellow-500');
          iconContainer.appendChild(crownIcon);
          break;
        case 1:
          const medalIcon = Utils.createIcon('medal', 'w-5 h-5 text-gray-400');
          iconContainer.appendChild(medalIcon);
          break;
        case 2:
          const awardIcon = Utils.createIcon('award', 'w-5 h-5 text-orange-600');
          iconContainer.appendChild(awardIcon);
          break;
        default:
          const numberBadge = Utils.createElement('div', 'w-6 h-6 bg-muted rounded-full flex items-center justify-center');
          const numberText = Utils.createElement('span', 'text-xs font-medium');
          numberText.textContent = index + 1;
          numberBadge.appendChild(numberText);
          iconContainer.appendChild(numberBadge);
      }
      
      return iconContainer;
    }

    function getPositionLabel(index, likes) {
      if (likes === 0) return 'Еще нет голосов';
      
      switch (index) {
        case 0:
          return 'Королева красоты';
        case 1:
          return 'Первая принцесса';
        case 2:
          return 'Вторая принцесса';
        default:
          return `${index + 1} место`;
      }
    }

    function render() {
      container.innerHTML = '';
      
      if (photos.length === 0) {
        renderEmptyState();
        return;
      }

      const sortedPhotos = [...photos].sort((a, b) => b.likes - a.likes);
      const totalVotes = photos.reduce((sum, photo) => sum + photo.likes, 0);

      renderLeaderboard(sortedPhotos, totalVotes);
    }

    function renderEmptyState() {
      const content = Utils.createElement('div', 'text-center py-12 pb-20');
      
      const trophyIcon = Utils.createIcon('trophy', 'w-12 h-12 text-muted-foreground mx-auto mb-4');
      const title = Utils.createElement('h2', 'mb-2');
      title.textContent = 'Рейтинг пуст';
      const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground');
      subtitle.textContent = 'Пока нет участников конкурса';
      const description = Utils.createElement('p', 'text-xs text-muted-foreground mt-2');
      description.textContent = 'Загрузите первое фото, чтобы начать соревнование!';
      
      content.appendChild(trophyIcon);
      content.appendChild(title);
      content.appendChild(subtitle);
      content.appendChild(description);
      container.appendChild(content);
      
      Utils.initIcons(content);
    }

    function renderLeaderboard(sortedPhotos, totalVotes) {
      // Header
      const header = Utils.createElement('div', 'text-center mb-6');
      const title = Utils.createElement('h2', 'mb-2');
      title.textContent = '👑 Рейтинг красоты';
      
      const stats = Utils.createElement('div', 'flex items-center justify-center gap-4 text-sm text-muted-foreground');
      const participantsText = Utils.createElement('span');
      participantsText.textContent = `${photos.length} участник${photos.length === 1 ? '' : photos.length < 5 ? 'а' : 'ов'}`;
      const separator = Utils.createElement('span');
      separator.textContent = '•';
      const votesText = Utils.createElement('span');
      votesText.textContent = `${totalVotes} голос${totalVotes === 1 ? '' : totalVotes < 5 ? 'а' : 'ов'}`;
      
      stats.appendChild(participantsText);
      stats.appendChild(separator);
      stats.appendChild(votesText);
      
      header.appendChild(title);
      header.appendChild(stats);
      
      // Photo list
      const photoList = Utils.createElement('div', 'space-y-3');
      
      sortedPhotos.forEach((photo, index) => {
        const isTopThree = index < 3;
        const percentage = totalVotes > 0 ? (photo.likes / totalVotes) * 100 : 0;
        
        const photoItem = Utils.createElement('div', `overflow-hidden bg-card border border-border rounded-lg shadow-sm ${
          isTopThree ? 'ring-1 ring-yellow-500/20' : ''
        }`);
        
        const content = Utils.createElement('div', 'flex items-center p-3 gap-3');
        
        // Position icon
        const positionIcon = getPositionIcon(index);
        content.appendChild(positionIcon);
        
        // Photo thumbnail
        const thumbnail = Utils.createElement('div', 'w-16 h-16 rounded-lg overflow-hidden flex-shrink-0');
        const image = Utils.createImageWithFallback(
          photo.url,
          `Фото от ${photo.author}`,
          'w-full h-full object-cover'
        );
        thumbnail.appendChild(image);
        content.appendChild(thumbnail);
        
        // User info
        const userInfo = Utils.createElement('div', 'flex-1 min-w-0');
        
        const userHeader = Utils.createElement('div', 'flex items-center gap-2 mb-1');
        const userAvatar = Utils.createElement('div', 'w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0');
        const userIcon = Utils.createIcon('user', 'w-3 h-3 text-white');
        userAvatar.appendChild(userIcon);
        
        const userName = Utils.createElement('span', 'text-sm font-medium truncate');
        userName.textContent = photo.author;
        
        userHeader.appendChild(userAvatar);
        userHeader.appendChild(userName);
        
        if (isTopThree) {
          const topBadge = Utils.createElement('div', 'text-xs bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded');
          topBadge.textContent = 'TOP';
          userHeader.appendChild(topBadge);
        }
        
        const positionLabel = Utils.createElement('p', 'text-xs text-muted-foreground');
        positionLabel.textContent = getPositionLabel(index, photo.likes);
        
        userInfo.appendChild(userHeader);
        userInfo.appendChild(positionLabel);
        
        // Progress bar
        if (totalVotes > 0) {
          const progressContainer = Utils.createElement('div', 'mt-1');
          const progressWrapper = Utils.createElement('div', 'flex items-center gap-2 text-xs text-muted-foreground');
          
          const progressBar = Utils.createElement('div', 'flex-1 bg-muted rounded-full h-1');
          const progressFill = Utils.createElement('div', 'bg-red-500 h-1 rounded-full transition-all duration-500');
          progressFill.style.width = `${percentage}%`;
          progressBar.appendChild(progressFill);
          
          const percentageText = Utils.createElement('span');
          percentageText.textContent = `${percentage.toFixed(1)}%`;
          
          progressWrapper.appendChild(progressBar);
          progressWrapper.appendChild(percentageText);
          userInfo.appendChild(progressContainer);
          userInfo.appendChild(progressWrapper);
        }
        
        content.appendChild(userInfo);
        
        // Likes section
        const likesSection = Utils.createElement('div', 'flex flex-col items-end gap-1 flex-shrink-0');
        
        const likesContainer = Utils.createElement('div', 'flex items-center gap-1 bg-red-50 px-2 py-1 rounded-full');
        const heartIcon = Utils.createIcon('heart', 'w-4 h-4 text-red-500');
        const likesCount = Utils.createElement('span', 'text-sm font-medium text-red-600');
        likesCount.textContent = photo.likes;
        
        likesContainer.appendChild(heartIcon);
        likesContainer.appendChild(likesCount);
        likesSection.appendChild(likesContainer);
        
        if (index < 3 && photo.likes > 0) {
          const fireEmoji = Utils.createElement('div', 'text-xs text-yellow-600');
          fireEmoji.textContent = '🔥';
          likesSection.appendChild(fireEmoji);
        }
        
        content.appendChild(likesSection);
        photoItem.appendChild(content);
        photoList.appendChild(photoItem);
      });
      
      // Footer
      const footer = Utils.createElement('div', 'mt-6 text-center');
      const footerText = Utils.createElement('p', 'text-xs text-muted-foreground');
      footerText.textContent = 'Голосование обновляется в реальном времени';
      footer.appendChild(footerText);
      
      if (totalVotes === 0) {
        const encouragementText = Utils.createElement('p', 'text-xs text-muted-foreground mt-1');
        encouragementText.textContent = 'Станьте первым, кто проголосует!';
        footer.appendChild(encouragementText);
      }
      
      container.appendChild(header);
      container.appendChild(photoList);
      container.appendChild(footer);
      
      Utils.initIcons(container);
    }

    // Public methods
    this.update = function(newPhotos) {
      photos = newPhotos;
      render();
    };

    // Initial render
    render();

    return container;
  }
};