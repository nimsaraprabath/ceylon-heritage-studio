import type { Metadata } from 'next';
import AccountPanel from './AccountPanel';

export const metadata: Metadata = {
  title: 'Studio Account',
  description: 'Create a Ceylon Heritage Studio account or sign in with your email and password.',
};

export default function AccountPage() {
  return <AccountPanel />;
}
