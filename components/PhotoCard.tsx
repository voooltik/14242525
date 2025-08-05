import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Heart, X, User, Crown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Photo {
  id: string;
  url: string;
  likes: number;
  author: string;
  authorId?: number;
}

interface PhotoCardProps {
  photo: Photo;
  onLike: (photoId: string) => void;
  onSkip: (photoId: string) => void;
  showActions?: boolean;
  rank?: number;
}

export function PhotoCard({ photo, onLike, onSkip, showActions = true, rank }: PhotoCardProps) {
  return (
    <Card className="w-full max-w-sm mx-auto overflow-hidden">
      <div className="relative">
        <div className="aspect-[3/4] overflow-hidden">
          <ImageWithFallback
            src={photo.url}
            alt={`Фото от ${photo.author}`}
            className="w-full h-full object-cover"
          />
        </div>
        
        {rank && rank <= 3 && (
          <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center shadow-lg">
            {rank === 1 ? (
              <Crown className="w-5 h-5 text-yellow-500" />
            ) : (
              <span className="text-sm font-medium">#{rank}</span>
            )}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm truncate max-w-32">{photo.author}</span>
          </div>
          <div className="flex items-center gap-1 bg-red-50 px-2 py-1 rounded-full">
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-600">{photo.likes}</span>
          </div>
        </div>

        {showActions && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 h-12"
              onClick={() => onSkip(photo.id)}
            >
              <X className="w-5 h-5 mr-1" />
              Пропустить
            </Button>
            <Button
              size="sm"
              className="flex-1 h-12 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600"
              onClick={() => onLike(photo.id)}
            >
              <Heart className="w-5 h-5 mr-1" />
              Красиво!
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}