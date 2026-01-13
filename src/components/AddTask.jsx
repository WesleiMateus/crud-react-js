/* eslint-disable react/prop-types */
import { useState } from "react";

export default function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <>
      <div className="space-y-4 bg-slate-200 rounded-md p-5 shadow flex flex-col">
        <input
          type="text"
          placeholder="Type a new Task"
          className="p-2 rounded-md shadow outline-none"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Give me a description"
          className="p-2 rounded-md shadow outline-none"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />
        <button
          onClick={() => {
            if (!title.trim() || !description.trim()) {
              alert("Digite ao menos o nome da tarefa!");
              return;
            }
            onAddTaskSubmit(title, description);
          }}
          className="p-2 rounded-md shadow bg-slate-500 text-white"
        >
          Add a new task
        </button>
      </div>
    </>
  );
}
