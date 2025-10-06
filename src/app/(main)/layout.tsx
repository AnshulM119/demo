import { AppHeader } from '@/components/layout/header';
import { Chatbot } from '@/components/chatbot/chatbot';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      {children}
      <Chatbot />
    </div>
  );
}
