import React, { useMemo, useState } from 'react';
import moment from 'moment';
import 'moment/locale/ru';
import uuidv4 from 'uuid/v4';
import './App.css';
import NoteEditor from './components/NoteEditor';
import NoteList from './components/NoteList';
import SearchBar from './components/SearchBar';
import useNotesStorage from './hooks/useNotesStorage';

moment.locale('ru'); // Разметка времени в попапе должна быть привычной

const STORAGE_KEY = 'chrome-extension-notes';
const COLOR_PRESETS = ['#FFD166', '#F4978E', '#D291BC', '#80CED7', '#F1E3D3'];

const App = () => {
  const [notes, setNotes] = useNotesStorage(STORAGE_KEY, []);
  const [query, setQuery] = useState('');
  const [onlyPinned, setOnlyPinned] = useState(false);
  const [editing, setEditing] = useState(null);
  const [colorFilter, setColorFilter] = useState('all');

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        const matchesQuery =
          note.title.toLowerCase().includes(query.toLowerCase()) ||
          note.content.toLowerCase().includes(query.toLowerCase());
        const matchesPin = onlyPinned ? note.pinned : true;
        const matchesColor = colorFilter === 'all' ? true : note.color === colorFilter;
        return matchesQuery && matchesPin && matchesColor;
      })
      .sort((a, b) => {
        if (a.pinned === b.pinned) {
          return b.updatedAt - a.updatedAt;
        }
        return a.pinned ? -1 : 1;
      });
  }, [notes, query, onlyPinned, colorFilter]);

  const saveNote = (draft) => {
    if (editing) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editing.id
            ? {
                ...note,
                ...draft,
                updatedAt: moment().valueOf(),
              }
            : note
        )
      );
      setEditing(null);
      return;
    }

    const newNote = {
      id: uuidv4(),
      title: draft.title,
      content: draft.content,
      color: draft.color,
      pinned: draft.pinned,
      createdAt: moment().valueOf(),
      updatedAt: moment().valueOf(),
    };

    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (editing && editing.id === id) {
      setEditing(null);
    }
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              pinned: !note.pinned,
              updatedAt: moment().valueOf(),
            }
          : note
      )
    );
  };

  const startEdit = (note) => {
    setEditing(note);
  };

  const cancelEdit = () => {
    setEditing(null);
  };

  const handleFilterColor = (color) => {
    setColorFilter(color);
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>Notes Popup</h1>
        <p className="app__subtitle">Мини-редактор для заметок прямо в браузере</p>
      </header>
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onlyPinned={onlyPinned}
        onPinnedToggle={setOnlyPinned}
        colorFilter={colorFilter}
        onColorFilterChange={handleFilterColor}
        colors={COLOR_PRESETS}
      />
      <NoteEditor
        key={editing ? editing.id : 'new-note'}
        editingNote={editing}
        onSave={saveNote}
        onCancel={cancelEdit}
        colors={COLOR_PRESETS}
      />
      <NoteList
        notes={filteredNotes}
        onDelete={deleteNote}
        onEdit={startEdit}
        onPin={togglePin}
      />
    </div>
  );
};

export default App;
