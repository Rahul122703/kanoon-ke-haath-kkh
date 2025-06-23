'use client';

import { useEffect, useState } from 'react';
import MobileNotice from './MobileNotice';

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 1024);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);
  
  return (
    <>
      {children}
      {isMobile && (
        <MobileNotice />
      )}
    </>
  );
}