import React, { useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { User, Star, AlertCircle, Smartphone } from 'lucide-react';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface TelegramAuthProps {
  onAuth: (user: TelegramUser) => void;
}

// Объявляем глобальные типы для Telegram WebApp
declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        initDataUnsafe: {
          user?: TelegramUser;
        };
        ready: () => void;
        expand: () => void;
        close: () => void;
        themeParams: {
          bg_color?: string;
          text_color?: string;
          hint_color?: string;
          link_color?: string;
          button_color?: string;
          button_text_color?: string;
          secondary_bg_color?: string;
        };
        colorScheme: 'light' | 'dark';
        version: string;
        platform: string;
        isExpanded: boolean;
        viewportHeight: number;
        viewportStableHeight: number;
      };
    };
  }
}

export function TelegramAuth({ onAuth }: TelegramAuthProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  useEffect(() => {
    // Небольшая задержка, чтобы дать время Telegram WebApp инициализироваться
    const timer = setTimeout(() => {
      initializeTelegram();
    }, 100);

    return () => clearTimeout(timer);
  }, [onAuth]);

  const initializeTelegram = () => {
    try {
      // Проверяем, запущено ли приложение в Telegram
      if (window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        
        // Устанавливаем debug информацию
        setDebugInfo({
          version: tg.version,
          platform: tg.platform,
          colorScheme: tg.colorScheme,
          isExpanded: tg.isExpanded,
          viewportHeight: tg.viewportHeight,
          hasUser: !!tg.initDataUnsafe?.user
        });

        // Проверяем наличие пользователя
        if (tg.initDataUnsafe?.user) {
          console.log('Telegram user found:', tg.initDataUnsafe.user);
          onAuth(tg.initDataUnsafe.user);
        } else {
          setError('Данные пользователя недоступны');
          setIsLoading(false);
        }
      } else if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        // Режим разработки
        setError('Режим разработки');
        setIsLoading(false);
      } else {
        setError('Приложение должно запускаться из Telegram');
        setIsLoading(false);
      }
    } catch (err) {
      console.error('Error initializing Telegram WebApp:', err);
      setError('Ошибка инициализации Telegram WebApp');
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    initializeTelegram();
  };

  const handleDevAuth = () => {
    // Для разработки - эмуляция пользователя
    const devUser: TelegramUser = {
      id: Date.now(),
      first_name: 'Dev',
      last_name: 'User',
      username: 'dev_user'
    };
    onAuth(devUser);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-sm p-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-primary-foreground animate-pulse" />
            </div>
            <h1 className="mb-2">Конкурс Красоты</h1>
            <p className="text-sm text-muted-foreground">
              Подключение к Telegram...
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        </Card>
      </div>
    );
  }

  if (error) {
    const isDev = error === 'Режим разработки';
    
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-sm p-8 text-center">
          <div className="mb-6">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
              isDev ? 'bg-yellow-500' : 'bg-destructive'
            }`}>
              {isDev ? (
                <Smartphone className="w-8 h-8 text-white" />
              ) : (
                <AlertCircle className="w-8 h-8 text-destructive-foreground" />
              )}
            </div>
            <h1 className="mb-2">{isDev ? 'Режим разработки' : 'Ошибка подключения'}</h1>
            <p className="text-sm text-muted-foreground mb-4">
              {isDev 
                ? 'Приложение запущено в режиме разработки'
                : error
              }
            </p>
          </div>
          
          <div className="space-y-3">
            {isDev ? (
              <Button onClick={handleDevAuth} className="w-full">
                <User className="w-4 h-4 mr-2" />
                Войти как тестовый пользователь
              </Button>
            ) : (
              <Button onClick={handleRetry} className="w-full">
                <User className="w-4 h-4 mr-2" />
                Повторить попытку
              </Button>
            )}
          </div>
          
          {debugInfo && (
            <details className="mt-4 text-left">
              <summary className="text-xs text-muted-foreground cursor-pointer">
                Отладочная информация
              </summary>
              <pre className="text-xs text-muted-foreground mt-2 p-2 bg-muted rounded overflow-auto">
                {JSON.stringify(debugInfo, null, 2)}
              </pre>
            </details>
          )}
          
          <p className="text-xs text-muted-foreground mt-4">
            {isDev 
              ? 'В production режиме используйте Telegram Mini App'
              : 'Убедитесь, что приложение запущено из Telegram'
            }
          </p>
        </Card>
      </div>
    );
  }

  return null;
}