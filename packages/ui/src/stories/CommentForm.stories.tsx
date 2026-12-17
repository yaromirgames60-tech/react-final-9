import { fn } from "storybook/test";

import preview from "../../.storybook/preview";
import { CommentForm } from "../components/comment";

const meta = preview.meta({
  title: "UI/CommentForm",
  component: CommentForm,
  tags: ["autodocs"],
  args: {
    image: "/avatars/john-avatar.jpg",
    onSubmit: fn(),
  },
});

export const Basic = meta.story();

export const DefaultAvatar = meta.story({
  args: {
    image: null,
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
});
