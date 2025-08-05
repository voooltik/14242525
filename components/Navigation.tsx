import React from 'react';
import { Button } from './ui/button';
import { Home, Trophy, Upload } from 'lucide-react';

interface NavigationProps {
  activeTab: 'feed' | 'upload' | 'top';
  onTabChange: (tab: 'feed' | 'upload' | 'top') => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="border-b bg-background">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg">📸 FotoRate</h1>
          
          <div className="flex gap-2">
            <Button
              variant={activeTab === 'feed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTabChange('feed')}
            >
              <Home className="w-4 h-4 mr-1" />
              Лента
            </Button>
            
            <Button
              variant={activeTab === 'upload' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTabChange('upload')}
            >
              <Upload className="w-4 h-4 mr-1" />
              Загрузить
            </Button>
            
            <Button
              variant={activeTab === 'top' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTabChange('top')}
            >
              <Trophy className="w-4 h-4 mr-1" />
              Топ
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}