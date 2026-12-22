// types/declarations.d.ts
declare module "*.mdx" {
  let MDXComponent: (props: any) => JSX.Element;
  export default MDXComponent;
}

declare module "!!raw-loader!*" {
  const content: string;
  export default content;
}
