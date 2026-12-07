import type { SVGProps } from 'react';

const paths = {
  truck: <><path d="M3 5h11v12H3zM14 9h4l3 4v4h-7M3 17H1V9M18 9v4h3"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  chat: <><path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.5-4.7A9 9 0 1 1 21 11.5Z"/><path d="M8 7c0 5 4 9 8 9l1-2-3-1-1 1-3-3 1-1-1-3Z"/></>,
  phone: <path d="M5 3 2 6c1 8 8 15 16 16l3-3-5-4-2 2c-3-1-6-4-7-7l2-2Z"/>,
  document: <path d="M5 2h10l4 4v16H5ZM14 2v5h5M8 11h8M8 15h8M8 19h5"/>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 5 10 8L22 5"/></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
};
export type IconName = keyof typeof paths;
export default function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>;
}
