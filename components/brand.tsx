import Image from 'next/image';

export default function Brand({ footer = false, onClick, homeLabel }: { footer?: boolean; onClick?: () => void; homeLabel: string }) {
  return <a href="#home" className={`brand${footer ? ' footer-brand' : ''}`} aria-label={homeLabel} onClick={onClick}>
    <span className="brand-image"><Image src="/brand/vzz-logo.png" alt="VZZ Logistics" width={768} height={512} /></span>
  </a>;
}
