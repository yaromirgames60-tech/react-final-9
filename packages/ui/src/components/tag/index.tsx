import cn from "classnames";

import classes from "./tag.module.css";

export interface TagProps {
  /** Текст тега */
  label: string;
  /** Контурное оформление */
  outline?: boolean;
  /** Адрес ссылки (если тег кликабельный) */
  href?: string;
}

export default function Tag({ label, outline = false, href }: TagProps) {
  const tagClasses = cn(classes["tag-pill"], classes["tag-default"], {
    [classes["tag-outline"]]: outline,
  });

  return href ? (
    <a className={tagClasses} href={href}>
      {label}
    </a>
  ) : (
    <span className={tagClasses}>{label}</span>
  );
}

export interface TagListProps {
  /** Список тегов */
  tags: string[];
  /** list — контурные теги статьи, cloud — облако популярных тегов */
  variant?: "list" | "cloud";
  /** Адрес ссылки тега (только для cloud) */
  getHref?: (tag: string) => string;
}

export function TagList({ tags, variant = "list", getHref }: TagListProps) {
  if (variant === "cloud") {
    return (
      <div className={classes["tag-list"]}>
        {tags.map((tag) => (
          <Tag key={tag} label={tag} href={getHref?.(tag)} />
        ))}
      </div>
    );
  }

  return (
    <ul className={classes["tag-list"]}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag label={tag} outline />
        </li>
      ))}
    </ul>
  );
}
