import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../features/todos/todoSlice';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

const TodoItem = ({ todo }) => {
    const dispatch = useDispatch();

    return (
        <motion.li
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group flex items-center justify-between p-4 glass-card rounded-2xl mb-4"
        >
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => dispatch(toggleTodo(todo.id))}
                    className={`transition-all duration-300 transform hover:scale-110 active:scale-90 ${todo.completed ? 'text-secondary' : 'text-slate-500 hover:text-primary'
                        }`}
                >
                    {todo.completed ? (
                        <CheckCircle className="w-6 h-6 fill-secondary/10" />
                    ) : (
                        <Circle className="w-6 h-6" />
                    )}
                </button>
                <span className={`text-lg font-medium transition-all duration-500 ${todo.completed ? 'line-through text-slate-500 italic opacity-60' : 'text-white'
                    }`}>
                    {todo.text}
                </span>
            </div>
            <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-accent hover:bg-accent/10 rounded-xl transition-all duration-300"
                title="Delete task"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </motion.li>
    );
};

export default TodoItem;
