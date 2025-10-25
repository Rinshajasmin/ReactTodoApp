import React, { useEffect, useRef, useState } from "react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import todo_icon from "../assets/todo_icon.png";
import Todoitems from "./Todoitems";
import TaskSummary from "./taskSummary";
import validateTask from "./taskValidations";

const Todo = () => {
  const [todoList, setTodoList] = useState(
    localStorage.getItem("Todos")
      ? JSON.parse(localStorage.getItem("Todos"))   
      : []
  );
  const inputRef = useRef();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [addError, setAddError] = useState("");
  const [editError, setEditError] = useState("");


  const add = () => {
    const inputText = inputRef.current.value.trim();
    
    
    const errorMsg = validateTask(inputText, todoList);
  if (errorMsg) {
    setAddError(errorMsg);
    return;
  }

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
      createdAt: Date.now(), 

    };
    setTodoList((prev) => [...prev, newTodo]); //to store the totdo
    inputRef.current.value = "";
    setAddError("");
    console.log(inputText);
  };
  const deleteTodo = (id) => {
    setTodoList((prvTodos) => {
      return prvTodos.filter((todo) => todo.id !== id);
    });
  };
  const toggle = (id) => {
    setTodoList((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.id === id) {
          const updated = { ...todo, isComplete: !todo.isComplete };
          console.log(
            `Todo "${updated.text}" is now complete: ${updated.isComplete}`
          );
          return updated;
        }
        return todo;
      });
    });
  };
  const startEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };
  
 const saveEdit = () => {
  const errorMsg = validateTask(editText, todoList, editId);
  if (errorMsg) {
    setEditError(errorMsg); 
    return;
  }

  const trimmedText = editText.trim();

  setTodoList((prevTodos) =>
    prevTodos.map((todo) =>
      todo.id === editId ? { ...todo, text: trimmedText } : todo
    )
  );

  setEditId(null);
  setEditText("");
  setEditError("");
};




  const completedCount = todoList.filter((todo) => todo.isComplete).length;
  const pendingCount = todoList.length - completedCount;


  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(todoList)); 
  }, [todoList]);

  useEffect(() => {
  if (addError) {
    const timer = setTimeout(() => setAddError(""), 3000);
    return () => clearTimeout(timer);
  }
}, [addError]);

useEffect(() => {
  if (editError) {
    const timer = setTimeout(() => setEditError(""), 3000);
    return () => clearTimeout(timer);
  }
}, [editError]);

  return (
    <>  <ToastContainer />
    <div
  className="backdrop-blur-sm shadow-2xl w-full max-w-md flex flex-col p-7 min-h-[550px] rounded-xl"
  style={{
    background: 'linear-gradient(to bottom, #ffffff, #ffe4f0)'
  }}
>
      {/* =========title================ */}
      <div className="flex items-center mt-7 gap-2">
        <img className="w-8" src={todo_icon} alt="" />
        <h1 className="text-3xl font-semibold">To Do List</h1>
      </div>
      {/* =========input================ */}
      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input
          ref={inputRef}
          className="bg-transparent border-0 outline-none
            flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600"
          type="text"
          placeholder="Add your Task"
        />
        <button
          onClick={add}
          className="border-none rounded-full bg-orange-600
            w-32 h-14 text-white text-lg font-medium cursor-pointer"
        >
          ADD +
        </button>
      </div>
      {addError && (
        <p className="text-red-500 text-base font-medium mt-1 ml-6 mb-4 ">
          {addError}
        </p>
      )}

      <TaskSummary
        completedCount={completedCount}
        pendingCount={pendingCount}
      />

      {/* =========To Do list================ */}
      <div className="overflow-y-auto max-h-72 pr-2">
        {todoList.map((item, index) => {
          return (
            <Todoitems
              key={index}
              text={item.text}
              id={item.id}
              isComplete={item.isComplete}
              createdAt={item.createdAt}
              deleteTodo={deleteTodo}
              toggle={toggle}
              editId={editId}
              startEdit={startEdit}
              editText={editText}
              setEditText={setEditText}
              saveEdit={saveEdit}
              editError={editError}
            />
          );
        })}
      </div>
    </div>
    </>
  );
};

export default Todo;
