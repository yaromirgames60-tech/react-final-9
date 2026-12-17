import cn from "classnames";

import classes from "./pagination.module.css";

export interface PageItemProps {
  /** Адрес страницы */
  href: string;
  /** Подпись ссылки */
  label: React.ReactElement | string;
  /** Текущая страница */
  isActive?: boolean;
  /** Недоступная страница */
  isDisabled?: boolean;
}

export function PageItem({ href, label, isActive = false, isDisabled = false }: PageItemProps) {
  const itemClasses = cn(classes["page-item"], {
    [classes.active]: isActive,
    [classes.disabled]: isDisabled,
  });

  return (
    <li className={itemClasses}>
      <a className={classes["page-link"]} href={href} aria-current={isActive ? "page" : undefined}>
        {label}
      </a>
    </li>
  );
}

export interface PaginationProps {
  /** Всего страниц */
  total: number;
  /** Номер текущей страницы */
  current: number;
  /** Адрес страницы по её номеру */
  getHref: (page: number) => string;
}

export default function Pagination({ total, current, getHref }: PaginationProps) {
  return (
    <ul className={classes.pagination}>
      {Array.from({ length: total }, (_value, index) => index + 1).map((page) => (
        <PageItem key={page} href={getHref(page)} label={String(page)} isActive={page === current} />
      ))}
    </ul>
  );
}
