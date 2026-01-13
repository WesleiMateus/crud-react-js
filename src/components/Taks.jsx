/* eslint-disable react/prop-types */

import { Trash, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({ tasks, toggleIsComplete, deleteTask }) {
  const navigate = useNavigate();

  function taskDetails(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/details?${query.toString()}`);
  }

  return (
    <>
      <div className="space-y-4 bg-slate-200 rounded-md p-5 shadow">
        {tasks.map((task) => {
          return (
            <>
              <div className="flex">
                <ul className="w-[500px]">
                  <li
                    key={task.id}
                    className={`bg-slate-400 p-2 rounded-md text-white w-full ${
                      task.isCompleted && "line-through"
                    }`}
                    onClick={() => toggleIsComplete(task.id)}
                  >
                    {task.title}
                  </li>
                </ul>
                <button
                  onClick={() => {
                    taskDetails(task);
                  }}
                  className="bg-slate-400 p-2 rounded-md text-white ml-1"
                >
                  <ChevronRight />
                </button>
                <button
                  className="bg-slate-400 p-2 rounded-md text-white ml-1"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash />
                </button>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
}

export default Tasks;
