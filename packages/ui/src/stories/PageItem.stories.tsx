import preview from "../../.storybook/preview";
import { PageItem } from "../components/pagination";

const meta = preview.meta({
  title: "UI/PageItem",
  component: PageItem,
  tags: ["autodocs"],
  args: {
    href: "/?page=1",
    label: "1",
  },
});

export const Basic = meta.story();

export const Active = meta.story({
  args: {
    isActive: true,
  },
});

export const Disabled = meta.story({
  args: {
    isDisabled: true,
  },
});
