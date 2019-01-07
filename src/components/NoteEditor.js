import React, { useEffect, useState } from 'react';

const defaultForm = (colors) => ({
  title: '',
  content: '',
  pinned: false,
  color: colors[0],
});

const NoteEditor = ({ editingNote, onSave, onCancel, colors }) => {
  const [form, setForm] = useState(defaultForm(colors));

  useEffect(() => {
    if (editingNote) {
      setForm({
        title: editingNote.title,
        content: editingNote.content,
        pinned: editingNote.pinned,
        color: editingNote.color,
      });
    } else {
      setForm(defaultForm(colors));
    }
  }, [editingNote, colors]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.content.trim() && !form.title.trim()) {
      return;
    }
    onSave({
      title: form.title.trim() || 'Без названия',
      content: form.content.trim(),
      pinned: form.pinned,
      color: form.color,
    });
    setForm(defaultForm(colors));
  };

  const handleCancel = () => {
    setForm(defaultForm(colors));
    onCancel();
  };

  return (
    <form className="note-editor" onSubmit={handleSubmit}>
      <input
        name="title"
        type="text"
        placeholder="Заголовок"
        value={form.title}
        onChange={handleChange}
      />
      <textarea
        name="content"
        placeholder="Текст заметки..."
        value={form.content}
        onChange={handleChange}
      />
      <div className="note-editor__controls">
        <label className="note-editor__pin">
          <input
            type="checkbox"
            name="pinned"
            checked={form.pinned}
            onChange={handleChange}
          />
          <span>Закрепить</span>
        </label>
        <div className="color-picker">
          {colors.map((paletteColor) => (
            <button
              key={paletteColor}
              type="button"
              className={`color-picker__dot ${
                form.color === paletteColor ? 'color-picker__dot--active' : ''
              }`}
              style={{ backgroundColor: paletteColor }}
              onClick={() => setForm((prev) => ({ ...prev, color: paletteColor }))}
              aria-label="Выбрать цвет"
            />
          ))}
        </div>
      </div>
      <div className="note-editor__actions">
        <button type="submit">{editingNote ? 'Обновить' : 'Добавить'}</button>
        {editingNote && (
          <button type="button" onClick={handleCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteEditor;
