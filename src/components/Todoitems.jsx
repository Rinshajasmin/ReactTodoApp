import React, { useEffect, useState } from "react";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete.png";
import edit_icon from "../assets/edit_icon.png";
import timeAgo from "./timeInfo";
import { toast } from 'react-toastify';


const Todoitems = ({
  text,
  id,
  isComplete,
  createdAt,
  deleteTodo,
  toggle,
  startEdit,
  editId,
  editText,
  setEditText,
  saveEdit,
  editError,

}) => {

    const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000); 

    return () => clearInterval(interval); 
  }, []);
  
  
   const handleDelete = (id) => {
    deleteTodo(id);
    toast.success('Task deleted successfully!', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
  };

  return (
    <div className="flex items-center my-3 gap-2">
      {editId === id ? (
        <div className="flex flex-col flex-1 gap-1">
          <div className="flex items-center gap-2">
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveEdit()}
              className="bg-gray-200 outline-none border-none rounded-full px-4 py-2 text-slate-700 w-full placeholder:text-slate-600"
              autoFocus
            />
            <button
              onClick={saveEdit}
              className="text-green-600 text-sm font-semibold"
            >
              Save
            </button>
          </div>

          {/* Error below input while editing the todos */}
          {editError && (
            <p className="text-red-500 text-base font-medium  ml-2">
              {editError}
            </p>
          )}
        </div>
      ) : (
        // {/* ===================time info================ */}

        <div
          onClick={() => toggle(id)}
          className="flex flex-1 items-center cursor-pointer"
        >
          <img src={isComplete ? tick : not_tick} alt="" className="w-7" />
          <div className="ml-4">
            <p
              className={`text-slate-700 text-[17px] ${
                isComplete ? "line-through" : ""
              }`}
            >
              {text}
            </p>
            <p className="text-xs text-slate-400">{timeAgo(createdAt)}</p>
          </div>
        </div>
      )}

      {/*  Edit Icon */}
      <img
        onClick={() => startEdit(id, text)}
        src={edit_icon}
        alt="Edit"
        className="w-3.5 cursor-pointer"
      />

      <img
        onClick={() => {
          handleDelete(id);
        }}
        src={delete_icon}
        alt=""
        className="w-3.5 cursor-pointer mr-3"
      />
    </div>
  );
};

export default Todoitems;
