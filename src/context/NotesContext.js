import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem('notes');
        return savedNotes ? JSON.parse(savedNotes) : [];
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [view, setView] = useState('notes'); // 'notes', 'archive', 'trash'

    // Theme State
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'light';
    });

    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.body.className = theme; // Apply class to body
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const addNote = (note) => {
        setNotes(prev => [{
            ...note,
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            isArchived: false,
            isTrashed: false,
            color: 'default', // Default color
            type: note.type || 'text', // 'text' or 'list'
            images: note.images || [],
            drawings: note.drawings || [],
            listItems: note.listItems || []
        }, ...prev]);
    };

    const updateNote = (id, updatedFields) => {
        setNotes(prev => prev.map(note => note.id === id ? { ...note, ...updatedFields } : note));
    };

    const deleteNote = (id) => {
        // If already in trash, permanently delete. Otherwise move to trash.
        setNotes(prev => {
            const note = prev.find(n => n.id === id);
            if (note.isTrashed) {
                return prev.filter(n => n.id !== id);
            }
            return prev.map(n => n.id === id ? { ...n, isTrashed: true, isArchived: false } : n);
        });
    };

    const restoreNote = (id) => {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, isTrashed: false, isArchived: false } : n));
    }

    const archiveNote = (id) => {
        setNotes(prev => prev.map(note => note.id === id ? { ...note, isArchived: !note.isArchived, isTrashed: false } : note));
    };

    const filteredNotes = notes.filter(note => {
        const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.content.toLowerCase().includes(searchQuery.toLowerCase());

        if (view === 'trash') return note.isTrashed && matchesSearch;
        if (view === 'archive') return note.isArchived && !note.isTrashed && matchesSearch;
        return !note.isArchived && !note.isTrashed && matchesSearch;
    });

    return (
        <NotesContext.Provider value={{
            notes,
            addNote,
            updateNote,
            deleteNote,
            archiveNote,
            restoreNote,
            searchQuery,
            setSearchQuery,
            view,
            setView,
            filteredNotes,
            theme,
            toggleTheme
        }}>
            {children}
        </NotesContext.Provider>
    );
};
