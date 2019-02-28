import React, { Component } from 'react';

const buildStateFromNote = (note, colors) => ({
  title: note ? note.title : '',
  content: note ? note.content : '',
  pinned: note ? note.pinned : false,
  color: note ? note.color : colors[0],
});

class NoteEditor extends Component {
  constructor(props) {
    super(props);
    this.state = buildStateFromNote(props.editingNote, props.colors);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.editingNote !== this.props.editingNote) {
      this.setState(buildStateFromNote(this.props.editingNote, this.props.colors));
    }
    if (
      !this.props.editingNote &&
      prevProps.colors !== this.props.colors &&
      this.state.color !== this.props.colors[0]
    ) {
      this.setState({ color: this.props.colors[0] });
    }
  }

  handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    this.setState({ [name]: type === 'checkbox' ? checked : value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const title = this.state.title.trim();
    const content = this.state.content.trim();

    if (!title && !content) {
      return;
    }

    this.props.onSave({
      title: title || 'Без названия',
      content,
      pinned: this.state.pinned,
      color: this.state.color,
    });

    if (!this.props.editingNote) {
      this.setState(buildStateFromNote(null, this.props.colors));
    }
  };

  handleColorPick = (color) => {
    this.setState({ color });
  };

  handleCancel = () => {
    this.setState(buildStateFromNote(null, this.props.colors));
    this.props.onCancel();
  };

  render() {
    const { colors, editingNote } = this.props;
    const { title, content, pinned, color } = this.state;

    // Форма максимально простая, чтобы не запутаться в полях
    return (
      <form className="note-editor" onSubmit={this.handleSubmit}>
        <input
          name="title"
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={this.handleChange}
        />
        <textarea
          name="content"
          placeholder="Текст заметки..."
          value={content}
          onChange={this.handleChange}
        />
        <div className="note-editor__controls">
          <label className="note-editor__pin">
            <input type="checkbox" name="pinned" checked={pinned} onChange={this.handleChange} />
            <span>Закрепить</span>
          </label>
          <div className="color-picker">
            {colors.map((paletteColor) => (
              <button
                key={paletteColor}
                type="button"
                className={`color-picker__dot ${
                  color === paletteColor ? 'color-picker__dot--active' : ''
                }`}
                style={{ backgroundColor: paletteColor }}
                onClick={() => this.handleColorPick(paletteColor)}
                aria-label="Выбрать цвет"
              />
            ))}
          </div>
        </div>
        <div className="note-editor__actions">
          <button type="submit">{editingNote ? 'Обновить' : 'Добавить'}</button>
          {editingNote && (
            <button type="button" onClick={this.handleCancel}>
              Отмена
            </button>
          )}
        </div>
      </form>
    );
  }
}

export default NoteEditor;
