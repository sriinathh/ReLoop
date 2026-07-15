// @reloop/partner-dashboard — Root redirect to dashboard
// TODO: Add auth check before redirect — unauthenticated users should go to /login
import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/dashboard');
}
