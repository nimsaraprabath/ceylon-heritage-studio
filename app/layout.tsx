import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/noto-sans-sinhala/400.css';
import '@fontsource/noto-sans-sinhala/600.css';
import '@fontsource/noto-sans-tamil/400.css';
import SiteShell from '@/components/sections/SiteShell';
import FirebaseAnalytics from './FirebaseAnalytics';
import './globals.css';
import './passport.css';

export const metadata: Metadata = {
  title: { default: 'Ceylon Heritage Studio | Explore Sri Lanka’s Living Heritage', template: '%s | Ceylon Heritage Studio' },
  description: 'Explore Sri Lankan culture through hands-on labs, original films and drum tracks, creative tools, nine studio themes and a 32-story archive.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><FirebaseAnalytics /><SiteShell>{children}</SiteShell></body></html>;
}
