import { ArrowLeft } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function TaskDetailsPage() {
  const [searhParams] = useSearchParams();

  const title = searhParams.get("title");
  const description = searhParams.get("description");

  const navigate = useNavigate();

  function returnToTasks() {
    navigate(`/`);
  }

  return (
    <>
      <div className="w-screen h-screen bg-slate-500 flex flex-col items-center items-start p-6">
        <div className="relative">
          <ArrowLeft
            onClick={returnToTasks}
            className="absolute left-[-100px] top-2 cursor-pointer text-slate-100"
          />
          <h1 className="text-3xl font-bold text-center text-white mb-5">
            Detalhes da tarefa
          </h1>
        </div>
        <div className="space-y-4 bg-slate-200 rounded-md p-5 shadow w-[450px] ">
          <h2 className="text-3xl font-bold text-center text-slate-500">
            {title}
          </h2>
          <p className="text-center text-slate-400 font-bold text-xl">
            {description}
          </p>
        </div>
      </div>
    </>
  );
}
