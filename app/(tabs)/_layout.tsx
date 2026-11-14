import { settingIcon, timeIcon, todoIcon, userIcon } from '@/components/ui/IconTabs';
import { BottomNavigation, BottomNavigationTab } from '@ui-kitten/components';
import { Href, Slot, usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';

const routes: Href[] = ["/Home", "/Todos", "/Time", "/Setting"];

export default function TabLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const selectedIndex = Math.max(0, routes.findIndex((route) => pathname === route));

  useEffect(() => {
    let active = true;
    const checkSession = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const payload = token ? jwtDecode<{ exp?: number }>(token) : null;
        if (!payload?.exp || payload.exp * 1000 <= Date.now()) {
          await AsyncStorage.removeItem('token');
          if (active) router.replace('/auth/Login');
          return;
        }
        if (active) setAuthorized(true);
      } catch {
        await AsyncStorage.removeItem('token');
        if (active) router.replace('/auth/Login');
      }
    };
    void checkSession();
    return () => { active = false; };
  }, [router]);

  if (!authorized) return null;

  return (
    <SafeAreaView className='flex-1' edges={['top']}>
      <SafeAreaView className='flex-1' edges={['left', 'right']}>
        <Slot />
      </SafeAreaView>

      <SafeAreaView
        edges={['bottom']}
        style={{ backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e8e9f0' }}
      >
        <BottomNavigation
          style={{ backgroundColor: '#ffffff', paddingTop: 4 }}
          appearance="noIndicator"
          selectedIndex={selectedIndex}
          onSelect={(index) => router.push(routes[index])}
        >
          <BottomNavigationTab icon={userIcon} title="Board" />
          <BottomNavigationTab icon={todoIcon} title="Todos" />
          <BottomNavigationTab icon={timeIcon} title="Time" />
          <BottomNavigationTab icon={settingIcon} title="Setting" />
        </BottomNavigation>
      </SafeAreaView>
    </SafeAreaView>
  );
}
