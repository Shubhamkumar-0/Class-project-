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
        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          <h1 className="mb-6 text-2xl font-bold md:text-3xl">My profile</h1>
          <Card className="max-w-2xl divide-y">
            <div className="flex items-center gap-4 p-5 sm:p-7">
              <Avatar className="size-16">
                <AvatarImage src={user.avatar} alt="" />
                <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                  {user.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <h2 className="mb-1 break-words text-xl font-semibold">{user.name}</h2>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium capitalize text-primary">
                  {user.role}
                </span>
              </div>
            </div>
            <dl className="p-5 sm:p-7">
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd className="mt-1 break-words font-medium">{user.email}</dd>
            </dl>
          </Card>
        </main>
      </div>
    </div>
  );
}
