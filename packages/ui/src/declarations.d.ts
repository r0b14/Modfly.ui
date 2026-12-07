// SVGs passam pelo SVGR (tsup, Storybook e Vitest): são componentes, nunca URLs.
declare module "*.svg" {
  const Component: import("react").FC<import("react").SVGProps<SVGSVGElement>>;
  export default Component;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.jpeg" {
  const src: string;
  export default src;
}

declare module "*.webp" {
  const src: string;
  export default src;
}
