import React from "react";
import cn from "classnames";

import classes from "./button.module.css";

export interface ButtonProps {
  /** Назначение кнопки */
  kind: "primary" | "secondary" | "danger";
  /** Оформление кнопки (true — с заливкой, false — только контур) */
  filled?: boolean;
  /** Иконка кнопки*/
  icon?: React.ReactElement;
  /** Размер кнопки*/
  size?: "sm" | "md" | "lg";
  /** Содержимое кнопки */
  children: React.ReactElement | string | Array<React.ReactElement | string>;
  /** Обработчик кликов */
  onClick?: () => void;
  /** CSS-стили */
  style?: React.CSSProperties;
  /** Тип (обычная или для отправки форм) */
  type?: "button" | "submit";
  /** Состояние */
  disabled?: boolean;
}

/** Основной UI-компонент для пользовательских взаимодействий */
export const Button = ({
  kind,
  filled = true,
  icon,
  type = "button",
  size = "md",
  children,
  disabled = false,
  onClick,
  style = {},
}: ButtonProps) => {
  const buttonClasses = cn(
    classes.btn,
    classes[`btn-${size}`],
    classes[filled ? `btn-${kind}` : `btn-outline-${kind}`],
  );

  return (
    <button className={buttonClasses} style={style} type={type} disabled={disabled} onClick={onClick}>
      {icon}
      {icon ? " " : null}
      {children}
    </button>
  );
};
