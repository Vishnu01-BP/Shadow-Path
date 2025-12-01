import { useEffect } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      if (title) {
        document.title = `ShadowPath | ${title}`;
      } else {
        document.title = 'ShadowPath - AI-Powered Shadow Work Therapy';
      }
    }, 10);

    return () => clearTimeout(timeoutId);
  }, [title]);
}