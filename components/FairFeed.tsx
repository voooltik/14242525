import React, { useState, useEffect, useCallback } from 'react';
import { PhotoCard } from './PhotoCard';
import { Button } from './ui/button';
import { RotateCcw, Sparkles } from 'lucide-react';

interface Photo {
  id: string;
  url: string;
  likes: number;
  author: string;
  authorId?: number;
}

interface PhotoView {
  photoId: string;
  viewCount: number;
}

interface FairFeedProps {
  photos: Photo[];
  onUpdatePhoto: (photoId: string, updates: Partial<Photo>) => void;
  currentUserId?: number;
}

export function FairFeed({ photos, onUpdatePhoto, currentUserId }: FairFeedProps) {
  const [photoViews, setPhotoViews] = useState<PhotoView[]>([]);
  const [currentPhotoId, setCurrentPhotoId] = useState<string | null>(null);
  const [isRoundComplete, setIsRoundComplete] = useState(false);

  // Фотографии доступные для показа (исключаем фото текущего пользователя)
  const availablePhotos = photos.filter(photo => photo.authorId !== currentUserId);

  // Инициализация счётчиков просмотров
  useEffect(() => {
    const newPhotoViews = availablePhotos.map(photo => ({
      photoId: photo.id,
      viewCount: photoViews.find(pv => pv.photoId === photo.id)?.viewCount || 0
    }));

    setPhotoViews(newPhotoViews);

    if (newPhotoViews.length > 0 && !currentPhotoId) {
      selectNextPhoto(newPhotoViews);
    }
  }, [photos, currentUserId]);

  const selectNextPhoto = useCallback((views: PhotoView[]) => {
    if (views.length === 0) {
      setCurrentPhotoId(null);
      return;
    }

    // Найдем минимальное количество просмотров
    const minViewCount = Math.min(...views.map(pv => pv.viewCount));
    
    // Получим все фото с минимальным количеством просмотров
    const leastViewedPhotos = views.filter(pv => pv.viewCount === minViewCount);
    
    // Проверяем, все ли фото просмотрены одинаковое количество раз
    const maxViewCount = Math.max(...views.map(pv => pv.viewCount));
    if (minViewCount === maxViewCount && minViewCount > 0) {
      setIsRoundComplete(true);
      return;
    }

    // Выбираем случайное фото из наименее просмотренных
    const randomIndex = Math.floor(Math.random() * leastViewedPhotos.length);
    const selectedPhoto = leastViewedPhotos[randomIndex];
    
    setCurrentPhotoId(selectedPhoto.photoId);
    setIsRoundComplete(false);
  }, []);

  const handlePhotoAction = (photoId: string, isLike: boolean) => {
    // Увеличиваем количество лайков если нужно
    if (isLike) {
      const photo = photos.find(p => p.id === photoId);
      if (photo) {
        onUpdatePhoto(photoId, { likes: photo.likes + 1 });
      }
    }

    // Увеличиваем счётчик просмотров для данного фото
    const updatedViews = photoViews.map(pv => 
      pv.photoId === photoId 
        ? { ...pv, viewCount: pv.viewCount + 1 }
        : pv
    );

    setPhotoViews(updatedViews);
    
    // Выбираем следующее фото
    selectNextPhoto(updatedViews);
  };

  const handleLike = (photoId: string) => {
    handlePhotoAction(photoId, true);
  };

  const handleSkip = (photoId: string) => {
    handlePhotoAction(photoId, false);
  };

  const resetRound = () => {
    const resetViews = photoViews.map(pv => ({ ...pv, viewCount: 0 }));
    setPhotoViews(resetViews);
    setIsRoundComplete(false);
    selectNextPhoto(resetViews);
  };

  // Текущее фото для показа
  const currentPhoto = availablePhotos.find(photo => photo.id === currentPhotoId);

  if (availablePhotos.length === 0) {
    return (
      <div className="text-center py-12 pb-24">
        <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="mb-2">Добро пожаловать!</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Пока нет участников конкурса
        </p>
        <p className="text-xs text-muted-foreground">
          Загрузите первое фото и начните голосование!
        </p>
      </div>
    );
  }

  if (isRoundComplete) {
    const totalViews = photoViews.reduce((sum, pv) => sum + pv.viewCount, 0);
    
    return (
      <div className="text-center py-12 pb-24">
        <Sparkles className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h3 className="mb-2">Раунд завершён!</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Вы справедливо оценили всех {availablePhotos.length} участников
        </p>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <p className="text-sm">
            💫 Всего оценок: {totalViews}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Каждый участник получил равное количество показов
          </p>
        </div>
        <Button onClick={resetRound} className="mb-4">
          <RotateCcw className="w-4 h-4 mr-2" />
          Начать новый раунд
        </Button>
        <p className="text-xs text-muted-foreground">
          Новые участники появятся автоматически
        </p>
      </div>
    );
  }

  if (!currentPhoto) {
    return (
      <div className="text-center py-12 pb-24">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-muted-foreground">
          Подготовка следующего участника...
        </p>
      </div>
    );
  }

  // Подсчитываем прогресс
  const totalViewsNeeded = availablePhotos.length;
  const currentRoundViews = photoViews.reduce((sum, pv) => sum + pv.viewCount, 0);
  const progress = Math.min(currentRoundViews, totalViewsNeeded);

  return (
    <div className="pb-24">
      <div className="mb-4 text-center">
        <h2 className="mb-2">💝 Голосование</h2>
        <p className="text-sm text-muted-foreground mb-2">
          Справедливая оценка участников
        </p>
        <div className="w-full bg-muted rounded-full h-1.5 mb-2">
          <div 
            className="bg-primary h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(progress / totalViewsNeeded) * 100}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {progress} из {totalViewsNeeded} оценок в раунде
        </p>
      </div>
      
      <PhotoCard
        photo={currentPhoto}
        onLike={handleLike}
        onSkip={handleSkip}
      />
      
      <div className="mt-4 text-center">
        <p className="text-xs text-muted-foreground">
          Каждый участник показывается равное количество раз
        </p>
      </div>
    </div>
  );
}