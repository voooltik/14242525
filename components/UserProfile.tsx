import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { User, Trophy, Heart, Star, LogOut, Camera } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface Photo {
  id: string;
  url: string;
  likes: number;
  author: string;
  authorId?: number;
}

interface UserProfileProps {
  user: TelegramUser;
  photos: Photo[];
  onLogout: () => void;
}

export function UserProfile({ user, photos, onLogout }: UserProfileProps) {
  const userPhotos = photos.filter(photo => photo.authorId === user.id);
  const totalLikes = userPhotos.reduce((sum, photo) => sum + photo.likes, 0);
  const bestPhoto = userPhotos.length > 0 ? userPhotos.reduce((best, current) => 
    current.likes > best.likes ? current : best
  ) : null;

  // Расчет позиции в рейтинге (по сумме лайков всех фото пользователя)
  const userRankings = photos
    .reduce((acc, photo) => {
      if (photo.authorId) {
        acc[photo.authorId] = (acc[photo.authorId] || 0) + photo.likes;
      }
      return acc;
    }, {} as Record<number, number>);

  const sortedRankings = Object.entries(userRankings)
    .map(([userId, likes]) => ({ userId: Number(userId), likes }))
    .sort((a, b) => b.likes - a.likes);

  const userRank = sortedRankings.findIndex(entry => entry.userId === user.id) + 1;
  const hasPhotos = userPhotos.length > 0;

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { text: '👑 Лидер', color: 'text-yellow-600' };
    if (rank <= 3) return { text: `🏆 Топ-${rank}`, color: 'text-orange-500' };
    if (rank <= 10) return { text: `⭐ Топ-${rank}`, color: 'text-blue-500' };
    return { text: `#${rank}`, color: 'text-muted-foreground' };
  };

  const rankBadge = hasPhotos && userRank > 0 ? getRankBadge(userRank) : null;

  return (
    <div className="pb-20">
      <Card className="p-6 mb-6">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            {user.photo_url ? (
              <ImageWithFallback
                src={user.photo_url}
                alt={user.first_name}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-10 h-10 text-white" />
            )}
          </div>
          
          <h2 className="mb-1">
            {user.first_name} {user.last_name || ''}
          </h2>
          
          {user.username && (
            <p className="text-sm text-muted-foreground mb-2">
              @{user.username}
            </p>
          )}

          {rankBadge && (
            <div className={`inline-block px-3 py-1 rounded-full bg-muted text-sm mb-4 ${rankBadge.color}`}>
              {rankBadge.text}
            </div>
          )}

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-lg font-medium">{userPhotos.length}</div>
              <div className="text-xs text-muted-foreground">Фото</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-red-500">{totalLikes}</div>
              <div className="text-xs text-muted-foreground">Голосов</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-yellow-500">
                {hasPhotos && userRank > 0 ? `#${userRank}` : '—'}
              </div>
              <div className="text-xs text-muted-foreground">Место</div>
            </div>
          </div>
        </div>
      </Card>

      {bestPhoto && (
        <Card className="p-4 mb-6">
          <h3 className="mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            Лучшее фото
          </h3>
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-lg overflow-hidden">
              <ImageWithFallback
                src={bestPhoto.url}
                alt="Лучшее фото"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1 text-red-500">
                <Heart className="w-4 h-4" />
                <span className="font-medium">{bestPhoto.likes} голосов</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Ваша лучшая работа
              </p>
            </div>
          </div>
        </Card>
      )}

      {!hasPhotos && (
        <Card className="p-6 mb-6 text-center">
          <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="mb-2">Нет загруженных фото</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Загрузите свое первое фото, чтобы участвовать в конкурсе
          </p>
        </Card>
      )}

      <Card className="p-4">
        <h3 className="mb-3">Статистика</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm">Загружено фото</span>
            <span className="text-sm font-medium">{userPhotos.length}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Получено голосов</span>
            <span className="text-sm font-medium text-red-500">{totalLikes}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Позиция в рейтинге</span>
            <span className={`text-sm font-medium ${rankBadge?.color || 'text-muted-foreground'}`}>
              {hasPhotos && userRank > 0 ? `${userRank} место` : 'Нет в рейтинге'}
            </span>
          </div>
          {userPhotos.length > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-sm">Среднее голосов за фото</span>
              <span className="text-sm font-medium">
                {(totalLikes / userPhotos.length).toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </Card>

      <Button 
        variant="outline" 
        className="w-full mt-6" 
        onClick={onLogout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Выйти
      </Button>
    </div>
  );
}