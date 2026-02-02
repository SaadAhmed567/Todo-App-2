import React from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import { ListTodo, CheckCircle2 } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl glass rounded-3xl overflow-hidden animate-fade-in">
        <div className="p-8 sm:p-12">
          <header className="mb-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-white/20">
              <ListTodo className="w-8 h-8 text-primary shadow-lg" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3 text-center">
              Plan <span className="text-primary italic">Smart</span>
            </h1>
            <div className="flex items-center gap-2 text-slate-400 font-medium">
              <CheckCircle2 className="w-4 h-4 text-secondary" />
              <p>Turn your goals into reality</p>
            </div>
          </header>

          <main className="space-y-8">
            <section>
              <TodoInput />
            </section>

            <section className="mt-10">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/5">
                <h2 className="text-lg font-bold text-slate-200">Pending Tasks</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-xs font-semibold text-slate-400 ring-1 ring-white/10 uppercase tracking-wider">
                  Today
                </span>
              </div>
              <TodoList />
            </section>
          </main>

          <footer className="mt-16 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500 text-sm font-medium">
              Elevate your productivity with <span className="text-primary">TodoApp</span>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
