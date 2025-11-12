import React, { useState, useEffect } from 'react';

/*
Components

TodoListComponent

TodoComponent
- Delete and Check/uncheck todo item

TodoFormComponent
- Enter task, clear form, validate includes checking for nonempty input
*/

export interface Todo {
    id: string;
    task: string;
    completed: boolean;
}

interface TodoFormProps {
    task: string;
}

const TodoListForm: React.FC<{
    onSubmit: (data: TodoFormProps) => void;
}> = ({onSubmit}) => {
    const [formData, setFormData] = useState<TodoFormProps>({
        task: ''
    });
    const [errors, setErrors] = useState<Partial<TodoFormProps>>({});

    const validateForm = ():boolean => {
        const newErrors: Partial<TodoFormProps> = {};

        if (formData.task.length === 0) {
            newErrors.task = 'Task is required.'
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
            setFormData(prev => ({...prev, task: ''}));
        }
    };

    const handleChange = (field: keyof TodoFormProps, value: string) => {
        setFormData(prev => ({...prev, [field]: value}));
        setErrors(prev => ({...prev, [field]: undefined}));
    };

    const handleCancel = () => {
        setFormData(prev => ({...prev, task: ''}));
    };
    return (
        <div>

        </div>
    )
}

const TodoItem: React.FC<{
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}> = ({todo, onToggle, onDelete}) => {
    return (
        <div className="todolist-card">
            <div className="todolist-task">
                <p>{todo.task}</p>
            </div>
            <div className="todolist-actions">
                <input type="checkbox"
                       checked={todo.completed}
                       onChange={() => {onToggle(todo.id)}}/>
                <button type="button"
                        onClick={() => {onDelete(todo.id)}}>DELETE</button>
            </div>
        </div>
    )
}
function getItems(key: string) {
    try {
        const items = localStorage.getItem(key);
        return items ? JSON.parse(items) : undefined;
    } catch(error) {
        console.error('Failed to fetch data from local storage.', error);
    }
}

const TodoListComponent: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>(() => {
        return getItems('todos') || [];
    })

    const handleAddTodo = (data: TodoFormProps) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            completed: false,
            ...data
        }
        setTodos(prev => [...prev, newTodo]);
    }

    const handleDeleteTodo = (id: string) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    }

    const handleToggleTodo = (id: string) => {
        setTodos(prev =>
            prev.map(todo => todo.id === id ? {...todo, completed: !todo.completed }
                : todo
            )
        );
    }


    return (
        <div>

        </div>
    )
}