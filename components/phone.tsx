import Image from 'next/image';

type PhoneProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function Phone({
  src,
  alt,
  width,
  height,
  sizes,
  className = '',
  preload = false,
}: PhoneProps) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__screen">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? 'high' : undefined}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
