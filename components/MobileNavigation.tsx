import React from 'react';
import { Button } from './ui/button';
import { Home, Trophy, Upload, User } from 'lucide-react';

interface MobileNavigationProps {
  activeTab: 'feed' | 'upload' | 'top' | 'profile';
  onTabChange: (tab: 'feed' | 'upload' | 'top' | 'profile') => void;
  photoCount: number;
}

export function MobileNavigation({ activeTab, onTabChange, photoCount }: MobileNavigationProps) {
  const tabs = [
    { id: 'feed' as const, icon: Home, label: 'Лента' },
    { id: 'upload' as const, icon: Upload, label: 'Добавить' },
    { id: 'top' as const, icon: Trophy, label: 'Топ' },
    { id: 'profile' as const, icon: User, label: 'Профиль' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
      <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <Button
              key={tab.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 h-auto py-2 px-3 min-w-0 ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {tab.id === 'top' && photoCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                )}
              </div>
              <span className="text-xs leading-none">{tab.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}