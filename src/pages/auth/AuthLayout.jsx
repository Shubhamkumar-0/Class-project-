import { GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function AuthLayout({ children }) {
  return (
    <main className="auth-page flex min-h-screen min-h-dvh items-center justify-center p-3 sm:p-7">
      <div className="grid w-full max-w-lg overflow-hidden rounded-2xl border bg-card shadow-lg lg:max-w-[980px] lg:grid-cols-[42%_1fr] lg:rounded-3xl">
        <div className="auth-brand flex items-center gap-3 p-5 text-white sm:px-9 lg:min-h-[540px] lg:flex-col lg:items-start lg:gap-6 lg:p-11">
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-teal-800 lg:size-14 lg:rounded-2xl">
            <GraduationCap className="size-7 lg:size-9" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight lg:text-[2rem]">Remote Classroom</h1>
            <p className="mt-1 text-sm text-teal-100 lg:mt-2 lg:text-base">For Rural Colleges</p>
          </div>
        </div>
        <Card className="auth-form my-auto min-w-0 rounded-none border-0 px-5 py-7 shadow-none sm:px-10 sm:py-9 lg:px-14">
          {children}
        </Card>
      </div>
    </main>
  );
}
