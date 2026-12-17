import preview from "../../.storybook/preview";
import { NavbarBrand } from "../components/nav";

const meta = preview.meta({
  title: "UI/NavbarBrand",
  component: NavbarBrand,
  tags: ["autodocs"],
});

export const Basic = meta.story();

export const CustomLabel = meta.story({
  args: {
    label: "conduit",
  },
});
