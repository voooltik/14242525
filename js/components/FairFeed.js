// FairFeed component for fair photo voting system

window.FairFeed = {
  create: function(photos, onUpdatePhoto, currentUserId) {
    const container = Utils.createElement('div', 'pb-24');
    
    // State
    let photoViews = [];
    let currentPhotoId = null;
    let isRoundComplete = false;

    // Get available photos (exclude current user's photos)
    function getAvailablePhotos() {
      return photos.filter(photo => photo.authorId !== currentUserId);
    }

    // Initialize photo views tracking
    function initializePhotoViews() {
      const availablePhotos = getAvailablePhotos();
      photoViews = availablePhotos.map(photo => ({
        photoId: photo.id,
        viewCount: photoViews.find(pv => pv.photoId === photo.id)?.viewCount || 0
      }));

      if (photoViews.length > 0 && !currentPhotoId) {
        selectNextPhoto();
      }
    }

    // Select next photo fairly
    function selectNextPhoto() {
      if (photoViews.length === 0) {
        currentPhotoId = null;
        render();
        return;
      }

      // Find minimum view count
      const minViewCount = Math.min(...photoViews.map(pv => pv.viewCount));
      
      // Get all photos with minimum view count
      const leastViewedPhotos = photoViews.filter(pv => pv.viewCount === minViewCount);
      
      // Check if round is complete
      const maxViewCount = Math.max(...photoViews.map(pv => pv.viewCount));
      if (minViewCount === maxViewCount && minViewCount > 0) {
        isRoundComplete = true;
        render();
        return;
      }

      // Select random photo from least viewed
      const randomIndex = Math.floor(Math.random() * leastViewedPhotos.length);
      const selectedPhoto = leastViewedPhotos[randomIndex];
      
      currentPhotoId = selectedPhoto.photoId;
      isRoundComplete = false;
      render();
    }

    // Handle photo action (like/skip)
    function handlePhotoAction(photoId, isLike) {
      // Update likes if needed
      if (isLike) {
        const photo = photos.find(p => p.id === photoId);
        if (photo) {
          onUpdatePhoto(photoId, { likes: photo.likes + 1 });
        }
      }

      // Update view count
      photoViews = photoViews.map(pv => 
        pv.photoId === photoId 
          ? { ...pv, viewCount: pv.viewCount + 1 }
          : pv
      );
      
      // Select next photo
      selectNextPhoto();
    }

    // Reset round
    function resetRound() {
      photoViews = photoViews.map(pv => ({ ...pv, viewCount: 0 }));
      isRoundComplete = false;
      selectNextPhoto();
    }

    // Render component
    function render() {
      container.innerHTML = '';
      
      const availablePhotos = getAvailablePhotos();
      
      if (availablePhotos.length === 0) {
        renderEmptyState();
        return;
      }

      if (isRoundComplete) {
        renderRoundComplete();
        return;
      }

      const currentPhoto = availablePhotos.find(photo => photo.id === currentPhotoId);
      if (!currentPhoto) {
        renderLoading();
        return;
      }

      renderVoting(currentPhoto, availablePhotos.length);
    }

    function renderEmptyState() {
      const content = Utils.createElement('div', 'text-center py-12 pb-24');
      
      const sparklesIcon = Utils.createIcon('sparkles', 'w-12 h-12 text-muted-foreground mx-auto mb-4');
      const title = Utils.createElement('h3', 'mb-2');
      title.textContent = 'Добро пожаловать!';
      const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground mb-4');
      subtitle.textContent = 'Пока нет участников конкурса';
      const description = Utils.createElement('p', 'text-xs text-muted-foreground');
      description.textContent = 'Загрузите первое фото и начните голосование!';
      
      content.appendChild(sparklesIcon);
      content.appendChild(title);
      content.appendChild(subtitle);
      content.appendChild(description);
      container.appendChild(content);
      
      Utils.initIcons(content);
    }

    function renderRoundComplete() {
      const totalViews = photoViews.reduce((sum, pv) => sum + pv.viewCount, 0);
      
      const content = Utils.createElement('div', 'text-center py-12 pb-24');
      
      const sparklesIcon = Utils.createIcon('sparkles', 'w-12 h-12 text-green-500 mx-auto mb-4');
      const title = Utils.createElement('h3', 'mb-2');
      title.textContent = 'Раунд завершён!';
      const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground mb-4');
      subtitle.textContent = `Вы справедливо оценили всех ${getAvailablePhotos().length} участников`;
      
      const statsCard = Utils.createElement('div', 'bg-muted p-4 rounded-lg mb-6');
      const statsText = Utils.createElement('p', 'text-sm');
      statsText.textContent = `💫 Всего оценок: ${totalViews}`;
      const statsSubtext = Utils.createElement('p', 'text-xs text-muted-foreground mt-1');
      statsSubtext.textContent = 'Каждый участник получил равное количество показов';
      
      statsCard.appendChild(statsText);
      statsCard.appendChild(statsSubtext);
      
      const resetButton = Utils.createElement('button', 'mb-4 flex items-center gap-2 bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors mx-auto');
      const resetIcon = Utils.createIcon('rotate-ccw', 'w-4 h-4');
      const resetText = Utils.createElement('span');
      resetText.textContent = 'Начать новый раунд';
      
      resetButton.appendChild(resetIcon);
      resetButton.appendChild(resetText);
      resetButton.addEventListener('click', resetRound);
      
      const description = Utils.createElement('p', 'text-xs text-muted-foreground');
      description.textContent = 'Новые участники появятся автоматически';
      
      content.appendChild(sparklesIcon);
      content.appendChild(title);
      content.appendChild(subtitle);
      content.appendChild(statsCard);
      content.appendChild(resetButton);
      content.appendChild(description);
      container.appendChild(content);
      
      Utils.initIcons(content);
    }

    function renderLoading() {
      const content = Utils.createElement('div', 'text-center py-12 pb-24');
      
      const spinner = Utils.createElement('div', 'w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4');
      const text = Utils.createElement('p', 'text-sm text-muted-foreground');
      text.textContent = 'Подготовка следующего участника...';
      
      content.appendChild(spinner);
      content.appendChild(text);
      container.appendChild(content);
    }

    function renderVoting(currentPhoto, totalPhotos) {
      // Header
      const header = Utils.createElement('div', 'mb-4 text-center');
      const title = Utils.createElement('h2', 'mb-2');
      title.textContent = '💝 Голосование';
      const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground mb-2');
      subtitle.textContent = 'Справедливая оценка участников';
      
      // Progress bar
      const currentRoundViews = photoViews.reduce((sum, pv) => sum + pv.viewCount, 0);
      const progress = Math.min(currentRoundViews, totalPhotos);
      
      const progressContainer = Utils.createElement('div', 'w-full bg-muted rounded-full h-1.5 mb-2');
      const progressBar = Utils.createElement('div', 'bg-primary h-1.5 rounded-full transition-all duration-300');
      progressBar.style.width = `${(progress / totalPhotos) * 100}%`;
      progressContainer.appendChild(progressBar);
      
      const progressText = Utils.createElement('p', 'text-xs text-muted-foreground');
      progressText.textContent = `${progress} из ${totalPhotos} оценок в раунде`;
      
      header.appendChild(title);
      header.appendChild(subtitle);
      header.appendChild(progressContainer);
      header.appendChild(progressText);
      
      // Photo card
      const photoCard = window.PhotoCard.create(currentPhoto, {
        onLike: (photoId) => handlePhotoAction(photoId, true),
        onSkip: (photoId) => handlePhotoAction(photoId, false),
        showActions: true
      });
      
      // Footer
      const footer = Utils.createElement('div', 'mt-4 text-center');
      const footerText = Utils.createElement('p', 'text-xs text-muted-foreground');
      footerText.textContent = 'Каждый участник показывается равное количество раз';
      footer.appendChild(footerText);
      
      container.appendChild(header);
      container.appendChild(photoCard);
      container.appendChild(footer);
    }

    // Public methods
    this.update = function(newPhotos, newOnUpdatePhoto, newCurrentUserId) {
      photos = newPhotos;
      onUpdatePhoto = newOnUpdatePhoto;
      currentUserId = newCurrentUserId;
      initializePhotoViews();
    };

    // Initialize
    initializePhotoViews();

    return container;
  }
};