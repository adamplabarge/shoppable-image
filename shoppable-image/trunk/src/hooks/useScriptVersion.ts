import { useEffect, useState } from 'react';

export const useScriptVersion = (scriptId: string): string | null => {
  const [scriptVersion, setScriptVersion] = useState<string | null>(null);

  useEffect(() => {
    const scriptElement = document.getElementById(scriptId);
    if (scriptElement) {
      const src = scriptElement.getAttribute('src');
      const version = getVersionFromSrc(src);
      console.log(`Script ${scriptId} version:`, version);
      setScriptVersion(version);
    } else {
      console.error(`Script element with ID ${scriptId} not found.`);
    }
  }, [scriptId]);

  const getVersionFromSrc = (src: string | null): string => {
    if (!src) return 'Unknown';
    const matches = src.match(/\?ver=(\d+(\.\d+)+)/);
    return matches ? matches[1] : 'Unknown';
  };

  return scriptVersion;
};