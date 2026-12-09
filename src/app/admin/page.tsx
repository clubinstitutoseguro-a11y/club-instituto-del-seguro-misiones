import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import {
  getBlueprints,
  getGalleryItems,
  getInquiries,
  getSiteSettings,
} from '@/lib/content';
import { AdminDashboard } from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const settings = getSiteSettings();
  const gallery = getGalleryItems();
  const blueprints = getBlueprints();
  const inquiries = getInquiries();

  return (
    <AdminDashboard
      adminName={session.name}
      initialSettings={settings}
      initialGallery={gallery}
      initialBlueprints={blueprints}
      initialInquiries={inquiries}
    />
  );
}
