﻿import React from 'react';
import NoteItem from './NoteItem';

const NoteList = ({ notes, onDelete, onPin, onEdit }) => {
  if (!notes.length) {
    return <p className="empty-state">Заметок пока нет, всё чисто.</p>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={() => onDelete(note.id)}
          onPin={() => onPin(note.id)}
          onEdit={() => onEdit(note)}
        />
      ))}
    </div>
  );
};

export default NoteList;
