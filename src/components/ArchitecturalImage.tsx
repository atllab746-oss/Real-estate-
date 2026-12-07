import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  title,
  className = '',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAECE9] via-[#DFE3DF] to-[#D4DAD4] text-[#2B332E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-3 text-[#1B4332] opacity-75" strokeWidth={1.5} />
        <p className="font-serif text-lg font-medium tracking-tight">{title || alt}</p>
        <p className="text-xs text-[#525A55] mt-1">Architectural elevation plate</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E6E9E6] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#ECEEEB] to-[#DFE3DF]"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
