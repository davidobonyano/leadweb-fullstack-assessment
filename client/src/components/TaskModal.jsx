import React, { useState, useEffect } from 'react';
import { PlusCircle, Calendar, FileText, AlertTriangle, CheckSquare, X } from 'lucide-react';

const TaskModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium',
        status: 'todo'
    });

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setFormData({ ...initialData });
            } else {
                setFormData({ title: '', description: '', dueDate: '', priority: 'medium', status: 'todo' });
            }
        }
    }, [isOpen, initialData]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        onClose();
    };

    return (
        <div className="modal-overlay fade-in">
            <div className="modal-content glass">
                <div className="modal-header flex justify-between">
                    <h3>{initialData ? 'Update Task' : 'New Task'}</h3>
                    <button className="btn-close" onClick={onClose}><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="task-form">
                    <div className="input-group">
                        <div className="input-icon-label">
                            <PlusCircle size={16} /> <span>Task Title</span>
                        </div>
                        <input
                            type="text"
                            placeholder="Enter task title..."
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <div className="input-icon-label">
                            <FileText size={16} /> <span>Description</span>
                        </div>
                        <textarea
                            placeholder="Enter task description (optional)..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                    <div className="form-row">
                        <div className="input-group">
                            <div className="input-icon-label">
                                <Calendar size={16} /> <span>Due Date</span>
                            </div>
                            <input
                                type="date"
                                value={formData.dueDate ? new Date(formData.dueDate).toISOString().split('T')[0] : ''}
                                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <div className="input-icon-label">
                                <AlertTriangle size={16} /> <span>Priority</span>
                            </div>
                            <select
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                required
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <div className="input-icon-label">
                                <CheckSquare size={16} /> <span>Status</span>
                            </div>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                required
                            >
                                <option value="todo">Todo</option>
                                <option value="in-progress">In-Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="btn-submit">
                        {initialData ? 'Update Task' : 'Create Task'}
                    </button>
                </form>
            </div>
            <style>{`
                .modal-overlay {
                    position: fixed;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background: rgba(15, 23, 42, 0.8);
                    display: flex; justify-content: center; align-items: center;
                    z-index: 1000;
                    backdrop-filter: blur(4px);
                }
                .modal-content {
                    width: 100%; max-width: 600px;
                    padding: 32px;
                    border-radius: 20px;
                    background: var(--surface-color);
                }
                .modal-header { margin-bottom: 24px; }
                .btn-close { background: transparent; color: var(--text-secondary); cursor: pointer; }
                .modal-content input, .modal-content textarea, .modal-content select {
                    width: 100%;
                    padding: 12px 14px;
                    background: rgba(15, 23, 42, 0.4);
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    color: var(--text-primary);
                    outline: none;
                }
                .form-row { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 16px; margin-top: 16px; }
                .btn-submit {
                    width: 100%; padding: 14px; background: var(--primary-color);
                    color: white; border-radius: 12px; font-weight: 600; margin-top: 24px;
                    transition: var(--transition); cursor: pointer;
                }
                .btn-submit:hover { background: var(--primary-hover); }
                .input-icon-label { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px; }
                @media (max-width: 640px) { .form-row { grid-template-columns: 1fr; } }
            `}</style>
        </div>
    );
};

export default TaskModal;
