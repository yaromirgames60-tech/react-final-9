import { Button } from "../button";
import { TagList } from "../tag";
import Typography from "../typography";

import classes from "./article.module.css";

export interface ArticleCardProps {
  /** Адрес статьи (slug) */
  slug: string;
  title: string;
  description: string;
  /** Список тэгов поста */
  tags: string[];
  author: {
    username: string;
    image?: string | null;
  };
  /** Дата публикации */
  date: string;
  favoriteCount: number;
  favorited: boolean;
  handleFavorite: () => void;
}

export default function ArticleCard({
  slug,
  title,
  description,
  tags,
  author,
  date,
  favorited,
  favoriteCount,
  handleFavorite,
}: ArticleCardProps) {
  const profileHref = `/profile/${author.username}`;

  return (
    <div className={classes["article-preview"]}>
      <div className={classes["article-meta"]}>
        <a href={profileHref}>
          <img src={author.image ?? "/avatars/default-avatar.jpg"} alt="" />
        </a>
        <div className={classes.info}>
          <a href={profileHref} className={classes.author}>
            {author.username}
          </a>
          <span className={classes.date}>{date}</span>
        </div>

        <Button
          onClick={handleFavorite}
          size="sm"
          filled={favorited}
          kind="primary"
          style={{ float: "right" }}
        >
          <>
            <i className="ion-heart"></i> {String(favoriteCount)}
          </>
        </Button>
      </div>

      <a href={`/article/${slug}`} className={classes["preview-link"]}>
        <Typography variant="h1" text={title} />
        <Typography variant="regular-gray" text={description} />

        <span>Read more...</span>
        <TagList tags={tags} />
      </a>
    </div>
  );
}
