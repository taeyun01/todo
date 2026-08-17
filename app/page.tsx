"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Header from "@/components/Header";
import TodoStats from "@/components/TodoStats";
import TodoInput from "@/components/TodoInput";
import FilterBar from "@/components/FilterBar";
import SortBar from "@/components/SortBar";
import TodoList from "@/components/TodoList";
import { mockTodos } from "@/lib/mock-data";
import { Filter, Priority, SortOption, Todo } from "@/lib/types";
import { sortByDueDate, sortByPriority } from "@/lib/utils";

const STORAGE_KEY = "todos";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(mockTodos);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<SortOption>("none");
  const [hydrated, setHydrated] = useState(false);

  useLayoutEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        // 마운트 시 localStorage에서 한 번만 동기화하므로 예외적으로 허용
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTodos(JSON.parse(saved));
      } catch {
        // 저장된 값이 손상된 경우 mockTodos 유지
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, hydrated]);

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const sortedTodos =
    sort === "dueDate"
      ? sortByDueDate(filteredTodos)
      : sort === "priority"
        ? sortByPriority(filteredTodos)
        : filteredTodos;

  const addTodo = ({
    text,
    dueDate,
    priority,
  }: {
    text: string;
    dueDate?: string;
    priority: Priority;
  }) => {
    const newTodo: Todo = {
      id: String(Date.now()),
      text,
      completed: false,
      createdAt: new Date().toISOString().slice(0, 10),
      dueDate,
      priority,
    };
    setTodos([newTodo, ...todos]);
    // console.log("할일 추가됨:", text);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  if (!hydrated) return null;

  return (
    <>
      <Header todos={todos} />
      <TodoStats todos={todos} />
      <TodoInput onAdd={addTodo} />
      <FilterBar value={filter} onChange={setFilter} />
      <SortBar value={sort} onChange={setSort} />
      <TodoList
        todos={sortedTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </>
  );
}
