import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';
import Note from './Note';
import CreateNote from './CreateNote';

const NotesList = () => {
    const { filteredNotes, view } = useContext(NotesContext);

    return (
        <main className="main-content">
            {view === 'notes' && <CreateNote />}

            <div className="notes-grid">
                {filteredNotes.map(note => (
                    <Note key={note.id} note={note} />
                ))}
            </div>

            {filteredNotes.length === 0 && (
                <div className="empty-state">
                    <p>No notes here</p>
                </div>
            )}
        </main>
    );
};

export default NotesList;
