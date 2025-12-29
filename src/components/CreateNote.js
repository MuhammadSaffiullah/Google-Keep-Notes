import React, { useState, useContext, useRef, useEffect } from 'react';
import { NotesContext } from '../context/NotesContext';
import { FiImage, FiCheckSquare, FiEdit2 } from 'react-icons/fi';
import DrawingModal from './DrawingModal';

const CreateNote = () => {
    const { addNote } = useContext(NotesContext);
    const [isExpanded, setIsExpanded] = useState(false);
    const [note, setNote] = useState({
        title: '',
        content: '',
        type: 'text',
        images: [],
        drawings: [],
        listItems: []
    });
    const [isDrawingModalOpen, setIsDrawingModalOpen] = useState(false);
    const containerRef = useRef(null);
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNote(prev => ({ ...prev, [name]: value }));
    };

    const handleListChange = (index, value) => {
        const newItems = [...note.listItems];
        newItems[index].text = value;
        setNote(prev => ({ ...prev, listItems: newItems }));
    }

    const addListItem = () => {
        setNote(prev => ({ ...prev, listItems: [...prev.listItems, { text: '', isChecked: false }] }));
    }

    const handleClose = () => {
        if (note.title.trim() || note.content.trim() || note.images.length > 0 || note.drawings.length > 0 || note.listItems.length > 0) {
            // Filter empty list items
            const cleanNote = {
                ...note,
                listItems: note.listItems.filter(item => item.text.trim() !== '')
            };
            if (cleanNote.type === 'list' && cleanNote.listItems.length === 0 && !cleanNote.title) {
                // Don't save empty list note
            } else {
                addNote(cleanNote);
            }
        }
        setNote({ title: '', content: '', type: 'text', images: [], drawings: [], listItems: [] });
        setIsExpanded(false);
    };

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target) && !isDrawingModalOpen) {
                handleClose();
            }
        };

        if (isExpanded) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isExpanded, note, isDrawingModalOpen]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNote(prev => ({ ...prev, images: [...prev.images, reader.result] }));
                setIsExpanded(true);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveDrawing = (dataUrl) => {
        setNote(prev => ({ ...prev, drawings: [...prev.drawings, dataUrl] }));
        setIsExpanded(true);
    };

    const toggleListMode = () => {
        setNote(prev => {
            if (prev.type === 'text') {
                // Convert text to list
                const items = prev.content.split('\n').map(text => ({ text, isChecked: false }));
                return { ...prev, type: 'list', listItems: items, content: '' };
            } else {
                // Convert list to text
                const text = prev.listItems.map(item => item.text).join('\n');
                return { ...prev, type: 'text', content: text, listItems: [] };
            }
        });
        setIsExpanded(true);
    }

    return (
        <div className="create-note-container" ref={containerRef}>
            <div className={`create-note-card ${isExpanded ? 'expanded' : ''}`}>
                {/* Images Preview */}
                {note.images.map((img, idx) => (
                    <img key={idx} src={img} alt="Note attachment" className="note-image" />
                ))}
                {/* Drawings Preview */}
                {note.drawings.map((drawing, idx) => (
                    <img key={idx} src={drawing} alt="Drawing attachment" className="note-image" style={{ backgroundColor: 'white' }} />
                ))}

                {isExpanded && (
                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={note.title}
                        onChange={handleChange}
                        className="note-title-input"
                    />
                )}

                {note.type === 'text' ? (
                    <textarea
                        name="content"
                        placeholder="Take a note..."
                        value={note.content}
                        onChange={handleChange}
                        onClick={() => setIsExpanded(true)}
                        className="note-content-input"
                        rows={isExpanded ? 3 : 1}
                    />
                ) : (
                    <div className="checklist-container">
                        {note.listItems.map((item, index) => (
                            <div key={index} className="checklist-item">
                                <input type="checkbox" disabled className="checklist-checkbox" />
                                <input
                                    type="text"
                                    value={item.text}
                                    onChange={(e) => handleListChange(index, e.target.value)}
                                    className="checklist-text"
                                    placeholder="List item"
                                    autoFocus
                                />
                            </div>
                        ))}
                        <div className="checklist-item" onClick={addListItem} style={{ cursor: 'text', color: 'gray' }}>
                            <span style={{ marginLeft: '24px' }}>+ List item</span>
                        </div>
                    </div>
                )}

                {isExpanded && (
                    <div className="create-note-actions">
                        <div className="create-note-tools">
                            <button className="icon-btn small" onClick={toggleListMode} title="New List">
                                <FiCheckSquare size={18} />
                            </button>
                            <button className="icon-btn small" onClick={() => setIsDrawingModalOpen(true)} title="New Drawing">
                                <FiEdit2 size={18} />
                            </button>
                            <button className="icon-btn small" onClick={() => fileInputRef.current.click()} title="New Image">
                                <FiImage size={18} />
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                accept="image/*"
                                onChange={handleImageUpload}
                            />
                        </div>
                        <button className="close-btn" onClick={handleClose}>Close</button>
                    </div>
                )}
            </div>

            <DrawingModal
                isOpen={isDrawingModalOpen}
                onClose={() => setIsDrawingModalOpen(false)}
                onSave={handleSaveDrawing}
            />
        </div>
    );
};

export default CreateNote;
