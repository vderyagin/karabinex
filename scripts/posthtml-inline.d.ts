declare module "posthtml-inline" {
  import type { Node } from "posthtml";

  export default function posthtmlInline(options: {
    root: string;
  }): (tree: Node) => Promise<Node>;
}
