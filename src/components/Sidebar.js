import React, { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';
import { Fibulb, FiArchive, FiTrash2 } from 'react-icons/fi';
import { MdLightbulbOutline } from "react-icons/md";


const Sidebar = ({ isOpen }) => {
    const { view, setView } = useContext(NotesContext);

    const navItems = [
        { id: 'notes', label: 'Notes', icon: <MdLightbulbOutline size={24} /> },
        { id: 'archive', label: 'Archive', icon: <FiArchive size={24} /> },
        { id: 'trash', label: 'Trash', icon: <FiTrash2 size={24} /> },
    ];

    return (
        <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
            <nav>
                {navItems.map(item => (
                    <div
                        key={item.id}
                        className={`nav-item ${view === item.id ? 'active' : ''}`}
                        onClick={() => setView(item.id)}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </div>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
