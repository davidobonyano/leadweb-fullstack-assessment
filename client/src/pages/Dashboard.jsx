import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutGrid, List, Filter, Loader2, AlertCircle, RefreshCcw, Plus } from 'lucide-react';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({ status: '', priority: '' });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = async () => {
        setLoading(true);
        setError('');
        try {
            const query = new URLSearchParams();
            if (filters.status) query.append('status', filters.status);
            if (filters.priority) query.append('priority', filters.priority);
            
            const { data } = await axios.get(`/api/tasks?${query.toString()}`);
            if (data.success) {
                setTasks(data.data);
            }
        } catch (err) {
            setError('Failed to load tasks. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [filters]);

    const handleCreateTask = async (taskData) => {
        try {
            const { data } = await axios.post('/api/tasks', taskData);
            if (data.success) {
                setTasks([data.data, ...tasks]);
            }
        } catch (err) {
            alert('Error creating task');
        }
    };

    const handleUpdateTask = async (id, updates) => {
        try {
            const { data } = await axios.put(`/api/tasks/${id}`, updates);
            if (data.success) {
                setTasks(tasks.map(t => t._id === id ? data.data : t));
            }
        } catch (err) {
            alert('Error updating task');
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            const { data } = await axios.delete(`/api/tasks/${id}`);
            if (data.success) {
                setTasks(tasks.filter(t => t._id !== id));
            }
        } catch (err) {
            alert('Error deleting task');
        }
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleModalSubmit = async (taskData) => {
        if (editingTask) {
            await handleUpdateTask(editingTask._id, taskData);
        } else {
            await handleCreateTask(taskData);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="dashboard fade-in">
            <div className="dashboard-grid">
                <div className="dashboard-content">
                    <header className="dashboard-header flex justify-between align-middle mb-24">
                        <div className="header-left">
                            <h2>Your Tasks</h2>
                            <p className="header-desc">Manage and track your personal productivity.</p>
                        </div>
                        <div className="header-actions">
                            <button className="btn-icon active" onClick={() => { setEditingTask(null); setIsModalOpen(true); }} title="Add New Task">
                                <Plus size={20} />
                            </button>
                            <button className="btn-icon">
                                <List size={20} />
                            </button>
                            <button className="btn-icon active">
                                <LayoutGrid size={20} />
                            </button>
                        </div>
                    </header>

                    <nav className="filter-bar glass mb-24">
                        <div className="filter-item">
                            <Filter size={16} />
                            <span>Filter by:</span>
                        </div>
                        <div className="filter-group">
                            <select name="status" value={filters.status} onChange={handleFilterChange}>
                                <option value="">All Status</option>
                                <option value="todo">Todo</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                            <select name="priority" value={filters.priority} onChange={handleFilterChange}>
                                <option value="">All Priorities</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                            <button onClick={fetchTasks} className="btn-refresh">
                                <RefreshCcw size={16} />
                            </button>
                        </div>
                    </nav>

                    <div className="tasks-container">
                        {loading ? (
                            <div className="status-message">
                                <Loader2 size={32} className="animate-spin" />
                                <p>Loading your tasks...</p>
                            </div>
                        ) : error ? (
                            <div className="status-message error">
                                <AlertCircle size={32} />
                                <p>{error}</p>
                                <button onClick={fetchTasks} className="btn-retry">Retry</button>
                            </div>
                        ) : tasks.length === 0 ? (
                            <div className="status-message empty">
                                <p>No tasks found. Start by creating one!</p>
                            </div>
                        ) : (
                            <div className="tasks-list">
                                {tasks.map(task => (
                                    <TaskItem 
                                        key={task._id} 
                                        task={task} 
                                        onUpdate={handleUpdateTask}
                                        onDelete={handleDeleteTask}
                                        onEdit={openEditModal}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <aside className="dashboard-sidebar">
                    <TaskForm onSubmit={handleCreateTask} />
                </aside>
            </div>

            <TaskModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSubmit={handleModalSubmit}
                initialData={editingTask}
            />

            <style>{`
                .dashboard { padding-bottom: 40px; }
                .dashboard-grid { 
                  display: grid; 
                  grid-template-columns: 1fr 380px; 
                  gap: 40px; 
                  align-items: start; 
                }
                .dashboard-header h2 { font-size: 2.2rem; margin-bottom: 4px; }
                .header-desc { color: var(--text-secondary); font-size: 1rem; }
                .btn-icon { background: var(--surface-color); border-radius: 10px; color: var(--text-secondary); padding: 10px; transition: var(--transition); border: 1px solid var(--border-color); cursor: pointer; }
                .btn-icon:hover { background: var(--surface-hover); color: var(--text-primary); }
                .btn-icon.active { background: rgba(99, 102, 241, 0.1); color: var(--primary-color); border-color: rgba(99, 102, 241, 0.4); }
                
                .filter-bar { display: flex; align-items: center; justify-content: space-between; padding: 12px 24px; border-radius: 16px; }
                .filter-item { display: flex; align-items: center; gap: 8px; color: var(--text-secondary); font-size: 0.9rem; font-weight: 500; }
                .filter-group { display: flex; align-items: center; gap: 12px; }
                .filter-group select {
                  padding: 8px 12px;
                  background: rgba(15, 23, 42, 0.3);
                  border: 1px solid var(--border-color);
                  border-radius: 8px;
                  color: var(--text-primary);
                  font-size: 0.85rem;
                  outline: none;
                }
                .btn-refresh { background: transparent; color: var(--text-secondary); border-radius: 8px; padding: 8px; transition: var(--transition); cursor: pointer; }
                .btn-refresh:hover { color: var(--primary-color); background: rgba(99, 102, 241, 0.1); transform: rotate(45deg); }
                
                .status-message {
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  justify-content: center;
                  padding: 60px;
                  color: var(--text-secondary);
                  gap: 16px;
                  text-align: center;
                }
                .status-message.error { color: var(--accent-high); }
                .btn-retry { margin-top: 8px; font-weight: 600; color: var(--primary-color); background: rgba(99, 102, 241, 0.1); border-radius: 10px; padding: 8px 20px; }
                .empty { opacity: 0.7; font-style: italic; }
                .animate-spin { animation: spin 1s linear infinite; }
                
                @media (max-width: 1024px) {
                  .dashboard-grid { grid-template-columns: 1fr; }
                  .dashboard-sidebar { order: -1; }
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
