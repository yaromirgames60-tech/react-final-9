import preview from "../../.storybook/preview";
import Tag from "../components/tag";

const meta = preview.meta({
  title: "UI/Tag",
  component: Tag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    label: "realworld",
  },
});

export const Default = meta.story();

export const Outline = meta.story({
  args: {
    outline: true,
  },
});

export const Link = meta.story({
  args: {
    href: "/tag/realworld",
  },
});
