import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export default function SmartImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackBg = 'bg-neutral-200',
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center ${fallbackBg} text-neutral-500 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-2 p-4 text-center">
          <ImageIcon className="h-7 w-7 opacity-50" />
          <span className="text-xs font-medium opacity-70">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-80'} ${className}`}
    />
  );
}
