import React from 'react';
import { Calendar, Flag, Trash2, CheckCircle, Circle, Clock, Edit3 } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';

const TaskItem = ({ task, onUpdate, onDelete, onEdit }) => {
  const getPriorityIcon = (p) => {
    switch (p) {
      case 'high': return <Flag size={14} className="priority-high" fill="currentColor" />;
      case 'medium': return <Flag size={14} className="priority-medium" fill="currentColor" />;
      case 'low': return <Flag size={14} className="priority-low" fill="currentColor" />;
      default: return null;
    }
  };

  const getStatusIcon = (s) => {
    switch (s) {
      case 'done': return <CheckCircle size={20} className="status-icon done" />;
      case 'in-progress': return <Clock size={20} className="status-icon progress" />;
      default: return <Circle size={20} className="status-icon todo" />;
    }
  };

  const nextStatus = {
    'todo': 'in-progress',
    'in-progress': 'done',
    'done': 'todo'
  };

  return (
    <div className={clsx('task-item glass-card fade-in', task.status === 'done' && 'task-done')}>
      <div className="task-left">
        <button 
          className="status-toggle" 
          onClick={() => onUpdate(task._id, { status: nextStatus[task.status] })}
        >
          {getStatusIcon(task.status)}
        </button>
        <div className="task-content">
          <h3 className="task-title">{task.title}</h3>
          {task.description && <p className="task-desc">{task.description}</p>}
          <div className="task-meta">
            <div className="meta-item">
              <Calendar size={14} />
              <span>{format(new Date(task.dueDate), 'MMM dd, yyyy')}</span>
            </div>
            <div className="meta-sep" />
            <div className="meta-item">
              {getPriorityIcon(task.priority)}
              <span className={clsx('priority-label', `priority-${task.priority}`)}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="task-actions flex gap-12">
        <button className="btn-action btn-edit" title="Edit Task" onClick={() => onEdit(task)}>
          <Edit3 size={18} />
        </button>
        <button className="btn-action btn-delete" title="Delete Task" onClick={() => onDelete(task._id)}>
          <Trash2 size={18} />
        </button>
      </div>
      <style>{`
        .task-item {
          display: flex;
          justify-content: space-between;
          padding: 20px;
          margin-bottom: 16px;
        }
        .task-left { display: flex; gap: 20px; align-items: flex-start; }
        .status-toggle { background: transparent; padding: 4px; color: var(--text-secondary); transition: var(--transition); border-radius: 50%; cursor: pointer; }
        .status-toggle:hover { color: var(--primary-color); background: rgba(99, 102, 241, 0.1); }
        .status-icon.done { color: var(--accent-done); }
        .status-icon.progress { color: var(--accent-medium); }
        .task-content { flex: 1; }
        .task-title { font-size: 1.1rem; margin-bottom: 4px; transition: var(--transition); }
        .task-done .task-title { text-decoration: line-through; opacity: 0.6; }
        .task-desc { font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.4; }
        .task-meta { display: flex; gap: 16px; align-items: center; }
        .meta-item { display: flex; gap: 6px; align-items: center; font-size: 0.8rem; color: var(--text-secondary); font-weight: 500; }
        .priority-label { text-transform: capitalize; }
        .meta-sep { width: 1px; height: 12px; background: var(--border-color); }
        .btn-action {
          background: transparent;
          color: var(--text-secondary);
          opacity: 0.4;
          transition: var(--transition);
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
        }
        .btn-action:hover { opacity: 1; background: rgba(255, 255, 255, 0.05); }
        .btn-edit:hover { color: var(--primary-color); }
        .btn-delete:hover { color: var(--accent-high); background: rgba(239, 68, 68, 0.1); }
      `}</style>
    </div>
  );
};

export default TaskItem;
