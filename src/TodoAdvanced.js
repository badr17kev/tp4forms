import { useState, useEffect } from "react"

export default function TodoAdvanced(){
    const [taches, setTaches] = useState([]);
    const [inputValue, setInput] = useState("");
    const [priority, setPriority] = useState("normal");
    const [filter, setFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState("");

    // Load tasks from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem("todos");
        if (saved) {
            setTaches(JSON.parse(saved));
        }
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(taches));
    }, [taches]);

    function handleAdd(){
        if (inputValue.trim()) {
            setTaches([...taches, { 
                id: Date.now(), 
                tache: inputValue,
                completed: false,
                priority: priority,
                createdAt: new Date().toISOString()
            }]);
            setInput("");
            setPriority("normal");
        }
    }

    function handleSupp(id) {
        setTaches(taches.filter(task => task.id !== id));
    }

    function toggleComplete(id) {
        setTaches(taches.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    }

    function startEdit(id, currentText) {
        setEditingId(id);
        setEditValue(currentText);
    }

    function saveEdit(id) {
        if (editValue.trim()) {
            setTaches(taches.map(task => 
                task.id === id ? { ...task, tache: editValue } : task
            ));
        }
        setEditingId(null);
        setEditValue("");
    }

    function cancelEdit() {
        setEditingId(null);
        setEditValue("");
    }

    function clearCompleted() {
        setTaches(taches.filter(task => !task.completed));
    }

    // Filter and search tasks
    const filteredTasks = taches
        .filter(task => {
            if (filter === "active") return !task.completed;
            if (filter === "completed") return task.completed;
            return true;
        })
        .filter(task => 
            task.tache.toLowerCase().includes(searchTerm.toLowerCase())
        );

    const stats = {
        total: taches.length,
        active: taches.filter(t => !t.completed).length,
        completed: taches.filter(t => t.completed).length
    };

    return(
        <div className="todo-container">
            <h1 className="app-title">📝 Ma Liste de Tâches</h1>
            
            {/* Input Section */}
            <div className="input-section">
                <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
                    placeholder="Ajouter une nouvelle tâche..."
                    className="todo-input"
                />
                
                <select 
                    value={priority} 
                    onChange={(e) => setPriority(e.target.value)}
                    className="priority-select"
                >
                    <option value="low">🟢 Basse</option>
                    <option value="normal">🟡 Normale</option>
                    <option value="high">🔴 Haute</option>
                </select>
                
                <button onClick={handleAdd} className="add-btn">
                    Ajouter
                </button>
            </div>

            {/* Stats */}
            <div className="stats">
                <span>Total: {stats.total}</span>
                <span>Actives: {stats.active}</span>
                <span>Complétées: {stats.completed}</span>
            </div>

            {/* Search and Filters */}
            <div className="controls">
                <input 
                    type="text"
                    placeholder="🔍 Rechercher..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                
                <div className="filter-buttons">
                    <button 
                        className={filter === "all" ? "active" : ""}
                        onClick={() => setFilter("all")}
                    >
                        Toutes
                    </button>
                    <button 
                        className={filter === "active" ? "active" : ""}
                        onClick={() => setFilter("active")}
                    >
                        Actives
                    </button>
                    <button 
                        className={filter === "completed" ? "active" : ""}
                        onClick={() => setFilter("completed")}
                    >
                        Complétées
                    </button>
                </div>

                {stats.completed > 0 && (
                    <button onClick={clearCompleted} className="clear-btn">
                        Effacer complétées
                    </button>
                )}
            </div>

            {/* Tasks List */}
            <div className="tasks-list">
                {filteredTasks.length === 0 ? (
                    <p className="empty-message">
                        {searchTerm ? "Aucune tâche trouvée" : "Aucune tâche. Ajoutez-en une!"}
                    </p>
                ) : (
                    filteredTasks.map(todo =>
                        <Task  
                            key={todo.id} 
                            task={todo}
                            isEditing={editingId === todo.id}
                            editValue={editValue}
                            onEdit={(value) => setEditValue(value)}
                            onSaveEdit={() => saveEdit(todo.id)}
                            onCancelEdit={cancelEdit}
                            onStartEdit={() => startEdit(todo.id, todo.tache)}
                            onToggle={() => toggleComplete(todo.id)}
                            onDelete={() => handleSupp(todo.id)}
                        />
                    )
                )}
            </div>
        </div>
    )
}

function Task({ task, isEditing, editValue, onEdit, onSaveEdit, onCancelEdit, onStartEdit, onToggle, onDelete }){
    const priorityEmoji = {
        low: "🟢",
        normal: "🟡",
        high: "🔴"
    };

    return(
        <div className={`task-item ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
            <div className="task-left">
                <input 
                    type="checkbox"
                    checked={task.completed}
                    onChange={onToggle}
                    className="task-checkbox"
                />
                
                {isEditing ? (
                    <input 
                        type="text"
                        value={editValue}
                        onChange={(e) => onEdit(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') onSaveEdit();
                            if (e.key === 'Escape') onCancelEdit();
                        }}
                        className="edit-input"
                        autoFocus
                    />
                ) : (
                    <p className="task-text">
                        <span className="priority-icon">{priorityEmoji[task.priority]}</span>
                        {task.tache}
                    </p>
                )}
            </div>

            <div className="task-actions">
                {isEditing ? (
                    <>
                        <button onClick={onSaveEdit} className="save-btn">✓</button>
                        <button onClick={onCancelEdit} className="cancel-btn">✕</button>
                    </>
                ) : (
                    <>
                        <button onClick={onStartEdit} className="edit-btn">✏️</button>
                        <button onClick={onDelete} className="delete-btn">🗑️</button>
                    </>
                )}
            </div>
        </div>
    )
}