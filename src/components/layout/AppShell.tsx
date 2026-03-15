'use client';

import { useState } from 'react';
import DesktopSidebar from './DesktopSidebar';
import RightPanel from './RightPanel';
import WriteSheet from '@/components/write/WriteSheet';
import LoginModal from '@/components/auth/LoginModal';
import { usePathname } from 'next/navigation';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [writeOpen, setWriteOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const path = usePathname();
  const isAdmin = path === '/admin';

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <div className="app-shell-grid">
        {/* Left sidebar — desktop only */}
        <div className="sidebar-col">
          <DesktopSidebar onWriteClick={() => setWriteOpen(true)} onLoginClick={() => setLoginOpen(true)} />
        </div>

        {/* Main content — always rendered once */}
        <div className="main-col">
          {children}
        </div>

        {/* Right panel — desktop only */}
        <div className="right-col">
          <RightPanel />
        </div>
      </div>

      {/* Modals */}
      <WriteSheet
        isOpen={writeOpen}
        onClose={() => setWriteOpen(false)}
        onPosted={() => setWriteOpen(false)}
      />
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  );
}
