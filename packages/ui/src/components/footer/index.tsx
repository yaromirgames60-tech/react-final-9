import cn from "classnames";

import classes from "./footer.module.css";

export interface FooterProps {
  /** Название сайта */
  brand?: string;
  /** Текст рядом с названием */
  attribution?: string;
}

export default function Footer({
  brand = "conduit",
  attribution = "An interactive learning project. Code & design licensed under MIT.",
}: FooterProps) {
  return (
    <footer>
      <div className="container">
        <a href="/" className={cn("logo-font", classes["logo-font"])}>
          {brand}
        </a>
        <span className={classes.attribution}>{attribution}</span>
      </div>
    </footer>
  );
}
