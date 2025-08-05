// PhotoCard component for displaying photos with actions

window.PhotoCard = {
  create: function(photo, options = {}) {
    const { 
      onLike, 
      onSkip, 
      showActions = true, 
      rank 
    } = options;

    // Main card container
    const card = Utils.createElement('div', 'w-full max-w-sm mx-auto overflow-hidden bg-card border border-border rounded-lg shadow-sm');

    // Image container
    const imageContainer = Utils.createElement('div', 'relative');
    const imageWrapper = Utils.createElement('div', 'aspect-[3/4] overflow-hidden');
    
    const image = Utils.createImageWithFallback(
      photo.url,
      `Фото от ${photo.author}`,
      'w-full h-full object-cover'
    );
    
    imageWrapper.appendChild(image);
    imageContainer.appendChild(imageWrapper);

    // Rank badge for top photos
    if (rank && rank <= 3) {
      const badge = Utils.createElement('div', 'absolute top-3 left-3 bg-background/90 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center shadow-lg');
      
      if (rank === 1) {
        const crownIcon = Utils.createIcon('crown', 'w-5 h-5 text-yellow-500');
        badge.appendChild(crownIcon);
      } else {
        badge.textContent = `#${rank}`;
        badge.classList.add('text-sm', 'font-medium');
      }
      
      imageContainer.appendChild(badge);
    }

    card.appendChild(imageContainer);

    // Content section
    const content = Utils.createElement('div', 'p-4');

    // User info and likes
    const userSection = Utils.createElement('div', 'flex items-center justify-between mb-3');
    
    // User info
    const userInfo = Utils.createElement('div', 'flex items-center gap-2');
    const avatar = Utils.createElement('div', 'w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center');
    const userIcon = Utils.createIcon('user', 'w-4 h-4 text-white');
    avatar.appendChild(userIcon);
    
    const userName = Utils.createElement('span', 'text-sm truncate max-w-32');
    userName.textContent = photo.author;
    
    userInfo.appendChild(avatar);
    userInfo.appendChild(userName);

    // Likes
    const likesContainer = Utils.createElement('div', 'flex items-center gap-1 bg-red-50 px-2 py-1 rounded-full');
    const heartIcon = Utils.createIcon('heart', 'w-4 h-4 text-red-500');
    const likesCount = Utils.createElement('span', 'text-sm font-medium text-red-600');
    likesCount.textContent = photo.likes;
    
    likesContainer.appendChild(heartIcon);
    likesContainer.appendChild(likesCount);

    userSection.appendChild(userInfo);
    userSection.appendChild(likesContainer);
    content.appendChild(userSection);

    // Action buttons
    if (showActions && (onLike || onSkip)) {
      const actionsContainer = Utils.createElement('div', 'flex gap-3');
      
      if (onSkip) {
        const skipButton = Utils.createElement('button', 'flex-1 h-12 flex items-center justify-center gap-1 bg-background border border-border rounded-md text-sm font-medium hover:bg-accent transition-colors');
        const skipIcon = Utils.createIcon('x', 'w-5 h-5');
        const skipText = Utils.createElement('span');
        skipText.textContent = 'Пропустить';
        
        skipButton.appendChild(skipIcon);
        skipButton.appendChild(skipText);
        
        skipButton.addEventListener('click', () => onSkip(photo.id));
        actionsContainer.appendChild(skipButton);
      }
      
      if (onLike) {
        const likeButton = Utils.createElement('button', 'flex-1 h-12 flex items-center justify-center gap-1 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white rounded-md text-sm font-medium transition-colors');
        const likeIcon = Utils.createIcon('heart', 'w-5 h-5');
        const likeText = Utils.createElement('span');
        likeText.textContent = 'Красиво!';
        
        likeButton.appendChild(likeIcon);
        likeButton.appendChild(likeText);
        
        likeButton.addEventListener('click', () => onLike(photo.id));
        actionsContainer.appendChild(likeButton);
      }
      
      content.appendChild(actionsContainer);
    }

    card.appendChild(content);

    // Initialize icons
    Utils.initIcons(card);

    return card;
  }
};