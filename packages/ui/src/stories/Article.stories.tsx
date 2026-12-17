import { useState } from "react";
import { fn } from "storybook/test";

import preview from "../../.storybook/preview";
import ArticleCard from "../components/article";

const meta = preview.meta({
  title: "UI/ArticleCard",
  component: ArticleCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {
    slug: "how-to-build-webapps-that-scale",
    author: {
      username: "John Lobster",
      image: "/avatars/john-avatar.jpg",
    },
    date: "January 20th",
    title: "How to build webapps that scale",
    description: "This is the description for the post.",
    tags: ["realworld", "implementations"],
    favoriteCount: 64,
    favorited: false,
    handleFavorite: fn(),
  },
  render: (props) => {
    const [currentFavoritedCount, setFavoritedCount] = useState(props.favoriteCount);
    const [currentFavorited, setFavorited] = useState(props.favorited);

    const handleClick = () => {
      setFavoritedCount((state) => (currentFavorited ? state - 1 : state + 1));
      setFavorited((state) => !state);
    };

    return (
      <ArticleCard
        {...props}
        favoriteCount={currentFavoritedCount}
        favorited={currentFavorited}
        handleFavorite={handleClick}
      />
    );
  },
});

export const Primary = meta.story();

export const Favorited = meta.story({
  args: {
    favorited: true,
  },
});

export const WithoutTags = meta.story({
  args: {
    tags: [],
  },
});

export const DefaultAvatar = meta.story({
  args: {
    author: {
      username: "John Lobster",
    },
  },
});
