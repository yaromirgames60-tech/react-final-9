import { fn } from "storybook/test";

import preview from "../../.storybook/preview";
import Comment from "../components/comment";

const meta = preview.meta({
  title: "UI/Comment",
  component: Comment,
  tags: ["autodocs"],
  args: {
    body: "With supporting text below as a natural lead-in to additional content.",
    author: {
      username: "Jacob Schmidt",
      image: "/avatars/john-avatar.jpg",
    },
    date: "Dec 29th",
    onDelete: fn(),
  },
});

export const Basic = meta.story();

export const Own = meta.story({
  args: {
    canDelete: true,
  },
});

export const DefaultAvatar = meta.story({
  args: {
    author: {
      username: "Jacob Schmidt",
    },
  },
});
