﻿import React from 'react';
import moment from 'moment';

const NoteItem = ({ note, onDelete, onPin, onEdit }) => {
  return (
    <article className="note-card" style={{ backgroundColor: note.color }}>
      <div className="note-card__header">
        <h3 className="note-card__title">
          {note.pinned ? '📌 ' : ''}
          {note.title}
        </h3>
        <span className="note-card__time">{moment(note.updatedAt).fromNow()}</span>
      </div>
      <p className="note-card__content">{note.content}</p>
      <div className="note-card__meta">
        <span>{moment(note.createdAt).format('DD MMM HH:mm')}</span>
        <span>{note.pinned ? 'Закреплена' : 'Обычная'}</span>
      </div>
      <div className="note-card__actions">
        <button type="button" onClick={onEdit}>
          Edit
        </button>
        <button type="button" onClick={onPin}>
          {note.pinned ? 'Unpin' : 'Pin'}
        </button>
        <button type="button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default NoteItem;
