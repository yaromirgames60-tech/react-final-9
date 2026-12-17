import preview from "../../.storybook/preview";
import { TagList } from "../components/tag";

const meta = preview.meta({
  title: "UI/TagList",
  component: TagList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    tags: ["programming", "javascript", "emberjs", "angularjs", "react", "mean", "node", "rails"],
  },
});

export const Outline = meta.story({
  args: {
    variant: "list",
  },
});

export const Cloud = meta.story({
  args: {
    variant: "cloud",
    getHref: (tag: string) => `/tag/${tag}`,
  },
});

export const Empty = meta.story({
  args: {
    tags: [],
  },
});
