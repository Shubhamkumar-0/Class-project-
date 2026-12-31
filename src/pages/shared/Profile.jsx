import { Mail } from 'lucide-react';
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar showMenuButton onMenuClick={() => setSidebarOpen(open => !open)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="classroom min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          <h1 className="mb-6 text-2xl font-bold md:text-3xl">My profile</h1>
          <Card className="profile-card overflow-hidden">
            <div className="identity">
              <Avatar className="mb-4 size-24 border-4 border-white shadow-md">
                <AvatarImage src={user.avatar} alt="" />
                <AvatarFallback className="bg-emerald-50 text-4xl text-teal-900">
                  {user.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <h2 className="mb-3 break-words text-2xl font-semibold">{user.name}</h2>
                <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium capitalize text-white">
                  {user.role}
                </span>
              </div>
            </div>
            <div className="min-w-0 flex items-center gap-4 p-6 sm:p-10">
              <Mail aria-hidden="true" className="size-11 shrink-0 rounded-xl bg-teal-50 p-3 text-primary" />
              <dl className="min-w-0">
                <dt className="text-sm text-muted-foreground">Email</dt>
                <dd className="mt-1 break-words font-medium">{user.email}</dd>
              </dl>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
