'use client';

import { useState, useCallback } from 'react';
import PinScreen from '@/components/PinScreen';
import HomeScreen from '@/components/HomeScreen';
import ProfileScreen from '@/components/ProfileScreen';

type Screen = 'pin' | 'home' | 'services' | 'more' | 'profile';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('pin');
  const [transitionDir, setTransitionDir] = useState<'left' | 'right' | 'up'>('up');

  const handlePinSuccess = useCallback(() => {
    setTransitionDir('up');
    setCurrentScreen('home');
  }, []);

  const navigateTo = useCallback((screen: Screen) => {
    const order: Screen[] = ['home', 'services', 'more', 'profile'];
    const fromIdx = order.indexOf(currentScreen);
    const toIdx = order.indexOf(screen);

    if (screen === currentScreen) return;

    if (fromIdx < toIdx) {
      setTransitionDir('right');
    } else {
      setTransitionDir('left');
    }
    setCurrentScreen(screen);
  }, [currentScreen]);

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="relative w-full max-w-[430px] min-h-screen overflow-hidden">
        {currentScreen === 'pin' && (
          <div key="pin" className="animate-slide-up">
            <PinScreen onSuccess={handlePinSuccess} />
          </div>
        )}
        {(currentScreen === 'home' || currentScreen === 'services' || currentScreen === 'more') && (
          <div
            key={currentScreen}
            className={transitionDir === 'right' ? 'animate-slide-left' : 'animate-slide-right'}
          >
            <HomeScreen
              activeTab={currentScreen === 'home' ? 'home' : currentScreen === 'services' ? 'services' : 'more'}
              onNavigate={navigateTo}
            />
          </div>
        )}
        {currentScreen === 'profile' && (
          <div key="profile" className="animate-slide-left">
            <ProfileScreen onNavigate={navigateTo} />
          </div>
        )}
      </div>
    </div>
  );
}
