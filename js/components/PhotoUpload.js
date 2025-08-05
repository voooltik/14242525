// PhotoUpload component for uploading photos

window.PhotoUpload = {
  create: function(onPhotoUploaded, currentUser) {
    const container = Utils.createElement('div', 'pb-20');

    // Header
    const header = Utils.createElement('div', 'text-center mb-6');
    const starIcon = Utils.createIcon('star', 'w-12 h-12 text-yellow-500 mx-auto mb-4');
    const title = Utils.createElement('h2', 'mb-2');
    title.textContent = 'Участвовать в конкурсе';
    const subtitle = Utils.createElement('p', 'text-sm text-muted-foreground');
    subtitle.textContent = 'Загрузите свое лучшее фото и получайте голоса';

    header.appendChild(starIcon);
    header.appendChild(title);
    header.appendChild(subtitle);

    // Card container
    const card = Utils.createElement('div', 'p-6 bg-card border border-border rounded-lg shadow-sm');

    // Form
    const form = Utils.createElement('form', 'space-y-6');

    // State variables
    let selectedFile = null;
    let previewUrl = '';
    let isUploading = false;
    let error = null;

    // File input and preview area
    const fileInputContainer = Utils.createElement('div');
    const label = Utils.createElement('label', 'block w-full cursor-pointer');
    label.setAttribute('for', 'photo-upload');

    const dropZone = Utils.createElement('div', 'border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors hover:border-primary');
    
    const fileInput = Utils.createElement('input', 'hidden', {
      id: 'photo-upload',
      type: 'file',
      accept: 'image/*'
    });

    // Update drop zone content
    function updateDropZone() {
      dropZone.innerHTML = '';
      dropZone.className = `border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        error 
          ? 'border-destructive bg-destructive/5' 
          : 'border-border hover:border-primary'
      }`;

      if (previewUrl) {
        const previewContainer = Utils.createElement('div', 'space-y-4');
        const imageContainer = Utils.createElement('div', 'max-w-48 mx-auto');
        const previewImage = Utils.createImageWithFallback(previewUrl, 'Предпросмотр', 'w-full aspect-[3/4] rounded-lg object-cover');
        imageContainer.appendChild(previewImage);
        
        const changeText = Utils.createElement('p', 'text-sm text-muted-foreground');
        changeText.textContent = 'Нажмите, чтобы выбрать другое фото';
        
        previewContainer.appendChild(imageContainer);
        previewContainer.appendChild(changeText);
        dropZone.appendChild(previewContainer);
      } else {
        const defaultContent = Utils.createElement('div', 'space-y-4');
        const cameraIcon = Utils.createIcon('camera', 'w-12 h-12 text-muted-foreground mx-auto');
        const textContainer = Utils.createElement('div');
        const mainText = Utils.createElement('p', 'text-sm font-medium');
        mainText.textContent = 'Выберите фото';
        const subText = Utils.createElement('p', 'text-xs text-muted-foreground mt-1');
        subText.textContent = 'JPG, PNG до 10MB';
        
        textContainer.appendChild(mainText);
        textContainer.appendChild(subText);
        defaultContent.appendChild(cameraIcon);
        defaultContent.appendChild(textContainer);
        dropZone.appendChild(defaultContent);
      }
      
      Utils.initIcons(dropZone);
    }

    // Error display
    const errorContainer = Utils.createElement('div', 'hidden');
    function showError(message) {
      error = message;
      errorContainer.innerHTML = '';
      errorContainer.className = 'flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg';
      
      const alertIcon = Utils.createIcon('alert-circle', 'w-4 h-4 text-destructive flex-shrink-0');
      const errorText = Utils.createElement('p', 'text-sm text-destructive');
      errorText.textContent = message;
      
      errorContainer.appendChild(alertIcon);
      errorContainer.appendChild(errorText);
      Utils.initIcons(errorContainer);
      
      updateDropZone();
      updateSubmitButton();
    }

    function clearError() {
      error = null;
      errorContainer.className = 'hidden';
      updateDropZone();
      updateSubmitButton();
    }

    // File handling
    fileInput.addEventListener('change', function(event) {
      const file = event.target.files?.[0];
      clearError();
      
      if (!file) {
        selectedFile = null;
        previewUrl = '';
        updateDropZone();
        updateSubmitButton();
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        showError('Пожалуйста, выберите изображение');
        return;
      }

      // Validate file size (10MB)
      if (file.size > 10 * 1024 * 1024) {
        showError('Размер файла не должен превышать 10MB');
        return;
      }

      selectedFile = file;
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = function(e) {
        previewUrl = e.target.result;
        updateDropZone();
        updateSubmitButton();
      };
      reader.readAsDataURL(file);
    });

    label.appendChild(dropZone);
    fileInputContainer.appendChild(label);
    fileInputContainer.appendChild(fileInput);

    // Submit button
    const submitButton = Utils.createElement('button', 'w-full h-12 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed', {
      type: 'submit'
    });

    function updateSubmitButton() {
      submitButton.innerHTML = '';
      submitButton.disabled = !selectedFile || isUploading || !!error;

      if (isUploading) {
        const loadingContainer = Utils.createElement('div', 'flex items-center gap-2');
        const spinner = Utils.createElement('div', 'w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin');
        const loadingText = Utils.createElement('span');
        loadingText.textContent = 'Загружаем...';
        
        loadingContainer.appendChild(spinner);
        loadingContainer.appendChild(loadingText);
        submitButton.appendChild(loadingContainer);
      } else {
        const uploadIcon = Utils.createIcon('upload', 'w-4 h-4 mr-2');
        const buttonText = Utils.createElement('span');
        buttonText.textContent = 'Участвовать в конкурсе';
        
        submitButton.appendChild(uploadIcon);
        submitButton.appendChild(buttonText);
        Utils.initIcons(submitButton);
      }
    }

    // Form submission
    form.addEventListener('submit', async function(event) {
      event.preventDefault();
      if (!selectedFile || !previewUrl || !currentUser || isUploading) return;

      isUploading = true;
      clearError();
      updateSubmitButton();

      try {
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const newPhoto = {
          id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          url: previewUrl,
          likes: 0,
          author: Utils.formatUserName(currentUser),
          authorId: currentUser.id
        };
        
        onPhotoUploaded(newPhoto);
        
        // Reset form
        selectedFile = null;
        previewUrl = '';
        fileInput.value = '';
        updateDropZone();
        
      } catch (err) {
        showError('Ошибка при загрузке фото. Попробуйте еще раз.');
      } finally {
        isUploading = false;
        updateSubmitButton();
      }
    });

    // Footer
    const footer = Utils.createElement('div', 'mt-6 text-center');
    const footerText = Utils.createElement('p', 'text-xs text-muted-foreground');
    footerText.textContent = 'Участвуя в конкурсе, вы соглашаетесь с публикацией фото';

    footer.appendChild(footerText);

    // Assemble form
    form.appendChild(fileInputContainer);
    form.appendChild(errorContainer);
    form.appendChild(submitButton);

    card.appendChild(form);

    // Assemble container
    container.appendChild(header);
    container.appendChild(card);
    container.appendChild(footer);

    // Initialize
    updateDropZone();
    updateSubmitButton();
    Utils.initIcons(container);

    return container;
  }
};