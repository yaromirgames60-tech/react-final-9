import preview from "../../.storybook/preview";
import Pagination from "../components/pagination";

const meta = preview.meta({
  title: "UI/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    total: 5,
    current: 1,
    getHref: (page: number) => `/?page=${page}`,
  },
});

export const FirstPage = meta.story();

export const MiddlePage = meta.story({
  args: {
    current: 3,
  },
});

export const LastPage = meta.story({
  args: {
    current: 5,
  },
});

export const ManyPages = meta.story({
  args: {
    total: 20,
    current: 7,
  },
});
