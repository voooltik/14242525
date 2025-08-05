import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Upload, Camera, Star, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PhotoUploadProps {
  onPhotoUploaded: (photo: { id: string; url: string; likes: number; author: string; authorId: number }) => void;
  currentUser: { id: number; first_name: string; last_name?: string } | null;
}

export function PhotoUpload({ onPhotoUploaded, currentUser }: PhotoUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError(null);
    
    if (!file) {
      setSelectedFile(null);
      setPreviewUrl('');
      return;
    }

    // Проверяем тип файла
    if (!file.type.startsWith('image/')) {
      setError('Пожалуйста, выберите изображение');
      return;
    }

    // Проверяем размер файла (максимум 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Размер файла не должен превышать 10MB');
      return;
    }

    setSelectedFile(file);
    
    // Создаем preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedFile || !previewUrl || !currentUser || isUploading) return;

    setIsUploading(true);
    setError(null);

    try {
      // В реальном приложении здесь был бы API вызов для загрузки файла
      // Например, на Supabase Storage или другой сервис
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newPhoto = {
        id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        url: previewUrl, // В реальном приложении здесь был бы URL с сервера
        likes: 0,
        author: `${currentUser.first_name}${currentUser.last_name ? ' ' + currentUser.last_name : ''}`,
        authorId: currentUser.id
      };
      
      onPhotoUploaded(newPhoto);
      
      // Reset form
      setSelectedFile(null);
      setPreviewUrl('');
      
      // Reset file input
      const fileInput = document.getElementById('photo-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
    } catch (err) {
      setError('Ошибка при загрузке фото. Попробуйте еще раз.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="pb-20">
      <div className="text-center mb-6">
        <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <h2 className="mb-2">Участвовать в конкурсе</h2>
        <p className="text-sm text-muted-foreground">
          Загрузите свое лучшее фото и получайте голоса
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label 
              htmlFor="photo-upload" 
              className="block w-full cursor-pointer"
            >
              <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                error 
                  ? 'border-destructive bg-destructive/5' 
                  : 'border-border hover:border-primary'
              }`}>
                {previewUrl ? (
                  <div className="space-y-4">
                    <div className="max-w-48 mx-auto">
                      <ImageWithFallback
                        src={previewUrl}
                        alt="Предпросмотр"
                        className="w-full aspect-[3/4] rounded-lg object-cover"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Нажмите, чтобы выбрать другое фото
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Camera className="w-12 h-12 text-muted-foreground mx-auto" />
                    <div>
                      <p className="text-sm font-medium">Выберите фото</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        JPG, PNG до 10MB
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </label>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              disabled={isUploading}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full h-12 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600"
            disabled={!selectedFile || isUploading || !!error}
          >
            {isUploading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Загружаем...
              </div>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Участвовать в конкурсе
              </>
            )}
          </Button>
        </form>
      </Card>

      <div className="mt-6 text-center">
        <p className="text-xs text-muted-foreground">
          Участвуя в конкурсе, вы соглашаетесь с публикацией фото
        </p>
      </div>
    </div>
  );
}