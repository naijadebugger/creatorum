/// <reference types="vite/client" />

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
declare module '*.webp';

// This tells TYpeScript: “When you see an image import, treat it as a string URL.” 