import { fn } from "storybook/test";

import preview from "../../.storybook/preview";
import { Button } from "../components/button";

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {
    onClick: fn(),
    kind: "primary",
    children: "Button",
  },
});

export const Primary = meta.story({
  args: {
    kind: "primary",
  },
});

export const PrimaryOutline = meta.story({
  args: {
    kind: "primary",
    filled: false,
  },
});

export const Secondary = meta.story({
  args: {
    kind: "secondary",
  },
});

export const SecondaryOutline = meta.story({
  args: {
    kind: "secondary",
    filled: false,
  },
});

export const Danger = meta.story({
  args: {
    kind: "danger",
  },
});

export const DangerOutline = meta.story({
  args: {
    kind: "danger",
    filled: false,
  },
});

export const Small = meta.story({
  args: {
    size: "sm",
  },
});

export const Large = meta.story({
  args: {
    size: "lg",
  },
});

export const WithIcon = meta.story({
  args: {
    icon: <i className="ion-heart"></i>,
    children: "Favorite",
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
});
