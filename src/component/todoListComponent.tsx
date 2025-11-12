import React, { useState, useEffect } from 'react';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

interface TodoListProps {
    myTodos: Todo[];
}

interface TodoItemData {
    text: string;
}

const TodoForm: React.FC<{
    todos: Todo[];
    onSubmit: (data: TodoItemData) => void;
}> = ({ todos, onSubmit }) => {
    const [formData, setFormData] = useState<TodoItemData>({
        text: ''
    });
    const [errors, setErrors] = useState<Partial<TodoItemData>>({});

    const validateForm = (): boolean => {
        const newErrors: Partial<TodoItemData> = {};
        if (formData.text.length === 0) {
            newErrors.text = 'Task required.';
        }
        for (const todo of todos) {
            if (todo.text.toLowerCase().trim() === formData.text.toLowerCase().trim()) {
                newErrors.text = 'Duplicate task.';
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
            setFormData(prev => ({...prev, text: ''}));
        }
    }

    const handleChange = (field: keyof TodoItemData, value: string) => {
        setFormData(prev => ({...prev, [field]: value}));
        if (errors[field]) {
            setErrors(prev => ({...prev, [field]: undefined}));
        }
    };

    const handleCancel = () => {
        setFormData(prev => ({...prev, text: ''}));
    };
    return (
        <div className="todolist-form">
            <div className="todolist-form-info">
                <label>Enter Task</label>
                {errors.text && <p>{errors.text}</p>}
            </div>
            <input type="text"
                   placeholder="Enter task"
                   value={formData.text}
                   onChange={(e) => {handleChange('text', e.target.value)}}
            />
            <div className="todolist-form-actions">
                <button type="button"
                        onClick={handleSubmit}>save</button>
                <button type="button"
                        onClick={handleCancel}>cancel</button>
            </div>

        </div>
    )
};

const TodoItem: React.FC<{
    todo: Todo,
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}> = ({todo, onToggle, onDelete}) => {

    return (
        <div className="todolist-card">
            <div className="todolist-task">
                <p>{todo.text}</p>
            </div>
            <div className="todolist-actions">
                <input type="checkbox"
                        checked={todo.completed}
                        onChange={() => {onToggle(todo.id)}}
                />
                <button type="button"
                    onClick={() => {onDelete(todo.id)}}>DELETE</button>
            </div>

        </div>
    )
};

function getItem(key: string) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : undefined;
    } catch (error) {
       console.error('error reading from local storage', error); 
    }
};

const TodoListComponent: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>(() => {
        return getItem('todos') || []
    });
    const [searchTerm, setSearchTerm] = useState<string>('');

    const filteredTodos = todos.filter(todo =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    },[todos]);

    const handleAddTodo = (data: TodoItemData) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            completed: false,
            ...data
        };
        setTodos(prev => [...prev, newTodo]);
    };
    const handleToggleTodo = (id: string) => {
        setTodos(prev => 
            prev.map(todo =>
                todo.id === id ?
                {...todo, completed: !todo.completed } : todo
            )
        )
    };
    const handleDeleteTodo = (id: string) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };
    return (
        <div className="todolist-container">
            <h1>To-do List</h1>
            <TodoForm
                todos={todos}
                onSubmit={handleAddTodo}
            />
            <div className="todolist-items">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={handleToggleTodo}
                    onDelete={handleDeleteTodo}
                />
            ))}
            </div>

        </div>
    )
};

export default TodoListComponent;