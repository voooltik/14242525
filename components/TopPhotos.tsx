import React from 'react';
import { Card } from './ui/card';
import { Trophy, Medal, Award, Heart, User, Crown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Photo {
  id: string;
  url: string;
  likes: number;
  author: string;
  authorId?: number;
}

interface TopPhotosProps {
  photos: Photo[];
}

export function TopPhotos({ photos }: TopPhotosProps) {
  const sortedPhotos = [...photos].sort((a, b) => b.likes - a.likes);
  const totalVotes = photos.reduce((sum, photo) => sum + photo.likes, 0);

  const getPositionIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 1:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 2:
        return <Award className="w-5 h-5 text-orange-600" />;
      default:
        return (
          <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
            <span className="text-xs font-medium">{index + 1}</span>
          </div>
        );
    }
  };

  const getPositionLabel = (index: number, likes: number) => {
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
  };

  if (photos.length === 0) {
    return (
      <div className="text-center py-12 pb-20">
        <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="mb-2">Рейтинг пуст</h2>
        <p className="text-sm text-muted-foreground">
          Пока нет участников конкурса
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Загрузите первое фото, чтобы начать соревнование!
        </p>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="text-center mb-6">
        <h2 className="mb-2">👑 Рейтинг красоты</h2>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>{photos.length} участник{photos.length === 1 ? '' : photos.length < 5 ? 'а' : 'ов'}</span>
          <span>•</span>
          <span>{totalVotes} голос{totalVotes === 1 ? '' : totalVotes < 5 ? 'а' : 'ов'}</span>
        </div>
      </div>

      <div className="space-y-3">
        {sortedPhotos.map((photo, index) => {
          const isTopThree = index < 3;
          const percentage = totalVotes > 0 ? (photo.likes / totalVotes) * 100 : 0;
          
          return (
            <Card key={photo.id} className={`overflow-hidden ${
              isTopThree ? 'ring-1 ring-yellow-500/20' : ''
            }`}>
              <div className="flex items-center p-3 gap-3">
                <div className="flex-shrink-0">
                  {getPositionIcon(index)}
                </div>

                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={photo.url}
                    alt={`Фото от ${photo.author}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-medium truncate">{photo.author}</span>
                    {isTopThree && (
                      <div className="text-xs bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded">
                        TOP
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {getPositionLabel(index, photo.likes)}
                  </p>
                  {totalVotes > 0 && (
                    <div className="mt-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="flex-1 bg-muted rounded-full h-1">
                          <div 
                            className="bg-red-500 h-1 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span>{percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <div className="flex items-center gap-1 bg-red-50 px-2 py-1 rounded-full">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-medium text-red-600">{photo.likes}</span>
                  </div>
                  {index < 3 && photo.likes > 0 && (
                    <div className="text-xs text-yellow-600">🔥</div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {sortedPhotos.length > 0 && (
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Голосование обновляется в реальном времени
          </p>
          {totalVotes === 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              Станьте первым, кто проголосует!
            </p>
          )}
        </div>
      )}
    </div>
  );
}