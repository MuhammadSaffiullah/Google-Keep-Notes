import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';
import { FiArchive, FiTrash2, FiRotateCcw } from 'react-icons/fi';
import { MdPalette } from 'react-icons/md';

const Note = ({ note }) => {
    const { deleteNote, archiveNote, restoreNote, updateNote } = useContext(NotesContext);

    const colors = ['default', '#f28b82', '#fbbc04', '#fff475', '#ccff90', '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb', '#fdcfe8', '#e6c9a8', '#e8eaed'];

    const handleColorChange = (color) => {
        updateNote(note.id, { color });
    }

    const toggleCheckbox = (index) => {
        const newItems = [...note.listItems];
        newItems[index].isChecked = !newItems[index].isChecked;
        updateNote(note.id, { listItems: newItems });
    }

    const isDefaultColor = !note.color || note.color === 'default' || note.color === '#ffffff' || note.color === '#202124';
    const noteStyle = isDefaultColor ? {} : { backgroundColor: note.color, color: '#202124' };

    return (
        <div className="note-card" style={noteStyle}>
            {/* Images */}
            {note.images && note.images.map((img, idx) => (
                <img key={idx} src={img} alt="Note attachment" className="note-image" />
            ))}
            {/* Drawings */}
            {note.drawings && note.drawings.map((drawing, idx) => (
                <img key={idx} src={drawing} alt="Drawing attachment" className="note-image" style={{ backgroundColor: 'white' }} />
            ))}

            <div className="note-content">
                {note.title && <h3 className="note-title">{note.title}</h3>}

                {note.type === 'text' ? (
                    <p className="note-text">{note.content}</p>
                ) : (
                    <div className="note-checklist">
                        {note.listItems && note.listItems.map((item, index) => (
                            <div key={index} className="checklist-item">
                                <input
                                    type="checkbox"
                                    checked={item.isChecked}
                                    onChange={() => toggleCheckbox(index)}
                                    className="checklist-checkbox"
                                />
                                <span className={`checklist-text ${item.isChecked ? 'checked' : ''}`}>{item.text}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="note-actions">
                {!note.isTrashed ? (
                    <>
                        <div className="color-picker-wrapper">
                            <button className="icon-btn small" title="Change Color">
                                <MdPalette size={18} />
                            </button>
                            <div className="color-palette">
                                {colors.map(c => (
                                    <div
                                        key={c}
                                        className="color-circle"
                                        style={{ backgroundColor: c === 'default' ? '#ffffff' : c, border: c === 'default' ? '1px solid #ccc' : 'none' }}
                                        title={c === 'default' ? 'Default' : c}
                                        onClick={() => handleColorChange(c)}
                                    />
                                ))}
                            </div>
                        </div>
                        <button className="icon-btn small" onClick={() => archiveNote(note.id)} title={note.isArchived ? "Unarchive" : "Archive"}>
                            <FiArchive size={18} />
                        </button>
                        <button className="icon-btn small" onClick={() => deleteNote(note.id)} title="Delete">
                            <FiTrash2 size={18} />
                        </button>
                    </>
                ) : (
                    <>
                        <button className="icon-btn small" onClick={() => restoreNote(note.id)} title="Restore">
                            <FiRotateCcw size={18} />
                        </button>
                        <button className="icon-btn small" onClick={() => deleteNote(note.id)} title="Delete Forever">
                            <FiTrash2 size={18} />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default Note;
