import React, { Component } from 'react';
import moment from 'moment';
import 'moment/locale/ru';
import uuidv4 from 'uuid/v4';
import './App.css';
import NoteEditor from './NoteEditor';
import NoteList from './NoteList';
import SearchBar from './SearchBar';

moment.locale('ru'); // Пусть формат даты сразу будет человеческим

const STORAGE_KEY = 'chrome-extension-notes';
const COLOR_PRESETS = ['#FFD166', '#F4978E', '#D291BC', '#80CED7', '#F1E3D3'];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      notes: [],
      query: '',
      onlyPinned: false,
      editingNote: null,
      colorFilter: 'all',
    };
  }

  componentDidMount() {
    const savedNotes = this.readFromStorage();
    if (savedNotes.length) {
      this.setState({ notes: savedNotes });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.notes !== this.state.notes) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.notes));
    }
  }

  readFromStorage = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return [];
    }
  };

  getFilteredNotes = () => {
    const { notes, query, onlyPinned, colorFilter } = this.state;
    const loweredQuery = query.toLowerCase();

    return notes
      .filter((note) => {
        const matchesQuery =
          note.title.toLowerCase().indexOf(loweredQuery) !== -1 ||
          note.content.toLowerCase().indexOf(loweredQuery) !== -1;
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
  };

  handleSaveNote = (draft) => {
    const { editingNote } = this.state;

    if (editingNote) {
      this.setState((prevState) => ({
        notes: prevState.notes.map((note) =>
          note.id === editingNote.id
            ? { ...note, ...draft, updatedAt: moment().valueOf() }
            : note
        ),
        editingNote: null,
      }));
      return;
    }

    const now = moment().valueOf();
    const newNote = {
      id: uuidv4(),
      title: draft.title,
      content: draft.content,
      color: draft.color,
      pinned: draft.pinned,
      createdAt: now,
      updatedAt: now,
    };

    this.setState((prevState) => ({
      notes: [newNote, ...prevState.notes],
    }));
  };

  handleDeleteNote = (id) => {
    this.setState((prevState) => ({
      notes: prevState.notes.filter((note) => note.id !== id),
      editingNote:
        prevState.editingNote && prevState.editingNote.id === id ? null : prevState.editingNote,
    }));
  };

  handlePinToggle = (id) => {
    this.setState((prevState) => ({
      notes: prevState.notes.map((note) =>
        note.id === id
          ? { ...note, pinned: !note.pinned, updatedAt: moment().valueOf() }
          : note
      ),
    }));
  };

  handleStartEdit = (note) => {
    this.setState({ editingNote: note });
  };

  handleCancelEdit = () => {
    this.setState({ editingNote: null });
  };

  handleQueryChange = (value) => {
    this.setState({ query: value });
  };

  handlePinnedToggle = (value) => {
    this.setState({ onlyPinned: value });
  };

  handleColorFilter = (color) => {
    this.setState({ colorFilter: color });
  };

  render() {
    const { query, onlyPinned, editingNote, colorFilter } = this.state;
    const filteredNotes = this.getFilteredNotes();

    return (
      <div className="app">
        <header className="app__header">
          <h1>Notes Popup</h1>
          <p className="app__subtitle">Мини-редактор для заметок прямо в браузере</p>
        </header>
        <SearchBar
          query={query}
          onQueryChange={this.handleQueryChange}
          onlyPinned={onlyPinned}
          onPinnedToggle={this.handlePinnedToggle}
          colorFilter={colorFilter}
          onColorFilterChange={this.handleColorFilter}
          colors={COLOR_PRESETS}
        />
        <NoteEditor
          key={editingNote ? editingNote.id : 'new-note'}
          editingNote={editingNote}
          onSave={this.handleSaveNote}
          onCancel={this.handleCancelEdit}
          colors={COLOR_PRESETS}
        />
        <NoteList
          notes={filteredNotes}
          onDelete={this.handleDeleteNote}
          onEdit={this.handleStartEdit}
          onPin={this.handlePinToggle}
        />
      </div>
    );
  }
}

export default App;
