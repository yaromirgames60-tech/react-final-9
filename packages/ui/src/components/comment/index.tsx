import { useState } from "react";

import { Button } from "../button";
import "./comment.css";

type CommentAuthor = {
  username: string;
  image?: string | null;
};

export interface CommentProps {
  /** Текст комментария */
  body: string;
  author: CommentAuthor;
  /** Дата публикации */
  date: string;
  /** Показывать иконку удаления (для автора комментария) */
  canDelete?: boolean;
  onDelete?: () => void;
}

export default function Comment({ body, author, date, canDelete = false, onDelete }: CommentProps) {
  const profileHref = `/profile/${author.username}`;

  return (
    <div className="card">
      <div className="card-block">
        <p className="card-text">{body}</p>
      </div>
      <div className="card-footer">
        <a href={profileHref} className="comment-author">
          <img
            src={author.image ?? "/avatars/default-avatar.jpg"}
            className="comment-author-img"
            alt=""
          />
        </a>
        &nbsp;
        <a href={profileHref} className="comment-author">
          {author.username}
        </a>
        <span className="date-posted">{date}</span>
        {canDelete ? (
          <span className="mod-options">
            <i className="ion-trash-a" onClick={onDelete}></i>
          </span>
        ) : null}
      </div>
    </div>
  );
}

export interface CommentFormProps {
  /** Аватар текущего пользователя */
  image?: string | null;
  /** Обработчик отправки комментария */
  onSubmit?: (body: string) => void;
  /** Состояние отправки */
  disabled?: boolean;
}

export function CommentForm({ image, onSubmit, disabled = false }: CommentFormProps) {
  const [body, setBody] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(body);
    setBody("");
  };

  return (
    <form className="card comment-form" onSubmit={handleSubmit}>
      <div className="card-block">
        <textarea
          className="form-control"
          placeholder="Write a comment..."
          rows={3}
          value={body}
          onChange={(event) => setBody(event.target.value)}
        />
      </div>
      <div className="card-footer">
        <img src={image ?? "/avatars/default-avatar.jpg"} className="comment-author-img" alt="" />
        <Button
          kind="primary"
          size="sm"
          type="submit"
          disabled={disabled || !body.trim()}
          style={{ float: "right" }}
        >
          Post Comment
        </Button>
      </div>
    </form>
  );
}
