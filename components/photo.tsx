import Image, { type ImageProps } from 'next/image';

export function toWebp(src: string) {
  return src.replace(/\.(jpe?g|png)$/i, '.webp');
}

export default function Photo({ src, ...props }: ImageProps) {
  return <Image src={typeof src === 'string' ? toWebp(src) : src} {...props} />;
}
