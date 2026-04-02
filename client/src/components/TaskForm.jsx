import React, { useState } from 'react';
import { PlusCircle, Calendar, FileText, AlertTriangle, CheckSquare } from 'lucide-react';

const TaskForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium',
        status: 'todo'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({ title: '', description: '', dueDate: '', priority: 'medium', status: 'todo' });
    };

    return (
        <form onSubmit={handleSubmit} className="task-form glass-card">
            <div className="form-header">
                <h3>Create New Task</h3>
            </div>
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
                        value={formData.dueDate}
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
                <PlusCircle size={18} />
                Create Task
            </button>
            <style>{`
                .task-form { padding: 32px; border-radius: 20px; display: flex; flex-direction: column; gap: 24px; position: sticky; top: 24px; }
                .form-header h3 { font-size: 1.5rem; margin-bottom: 8px; color: var(--text-primary); }
                .input-icon-label { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px; font-weight: 500; }
                .input-group input, .input-group textarea, .input-group select {
                    width: 100%;
                    padding: 12px 14px;
                    background: rgba(15, 23, 42, 0.4);
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    color: var(--text-primary);
                    outline: none;
                    transition: var(--transition);
                }
                .input-group input:focus, .input-group textarea:focus, .input-group select:focus { border-color: var(--primary-color); background: rgba(15, 23, 42, 0.6); }
                .input-group textarea { height: 100px; resize: none; }
                .form-row { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 16px; }
                .btn-submit {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 12px;
                    padding: 14px;
                    background: var(--primary-color);
                    color: white;
                    font-weight: 600;
                    border-radius: 12px;
                    margin-top: 8px;
                    transition: var(--transition);
                }
                .btn-submit:hover { background: var(--primary-hover); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4); }
                @media (max-width: 640px) { .form-row { grid-template-columns: 1fr; } }
            `}</style>
        </form>
    );
};

export default TaskForm;
