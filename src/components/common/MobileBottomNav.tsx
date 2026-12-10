import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Search, Trophy, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function MobileBottomNav() {
  const { profile } = useAuth();
  const location = useLocation();

  const isGuest = !profile || profile.uid === 'guest' || profile.displayName === 'Зочин';
  if (isGuest) return null;

  // Keep bottom nav hidden on landing / auth / signup / forgot-password screens
  const hiddenRoutes = ['/', '/login', '/signup', '/forgot-password'];
  if (hiddenRoutes.includes(location.pathname)) return null;

  const navItems = [
    {
      to: '/dashboard',
      label: 'Нүүр',
      icon: Home,
      active: location.pathname === '/dashboard' || location.pathname.startsWith('/grammar') || location.pathname.startsWith('/listening') || location.pathname.startsWith('/reading') || location.pathname.startsWith('/exam') || location.pathname.startsWith('/lessons'),
    },
    {
      to: '/vocab',
      label: 'Үгс',
      icon: BookOpen,
      active: location.pathname === '/vocab',
    },
    {
      to: '/dictionary',
      label: 'Толь',
      icon: Search,
      active: location.pathname === '/dictionary',
    },
    {
      to: '/leaderboard',
      label: 'Лидер',
      icon: Trophy,
      active: location.pathname === '/leaderboard',
    },
    {
      to: '/profile',
      label: 'Профайл',
      icon: User,
      active: location.pathname === '/profile' || location.pathname === '/payment',
    },
  ];

  return (
    <nav
      aria-label="Гар утасны үндсэн цэс"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-border-sub pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(20,20,20,0.06)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[44px] relative transition-colors active:scale-95 ${
                item.active ? 'text-primary-orange' : 'text-ink/50 hover:text-ink'
              }`}
            >
              {item.active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary-orange rounded-full" />
              )}
              <Icon className="w-5 h-5" strokeWidth={item.active ? 2.5 : 2} />
              <span className={`text-[10px] tracking-tight whitespace-nowrap ${item.active ? 'font-black' : 'font-semibold'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
