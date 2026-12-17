import { useState,useEffect } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import CategoryForm from "./components/CategoryForm";

 export interface Category{

    id:number;
    name:string;
  }

  interface Task{

    id: number;
    title:string;
    description:string|null;
    completed:boolean;
    createdAt:string;
    categoryId:number;
  }
 

  

function App() {

  const[categories,setCategories]=useState<Category[]>([]);
  const[tasks,setTasks]=useState<Task[]>([]);
  const[editingTaskId,setEditingTaskId]=useState<number>(0);
  const[editTitle,setEditTitle]=useState<string>("");
  const[editDescription,setEditDescription]=useState<string>("");



 const fetchCategories=async()=>{
try {

  const response= await axios.get<Category[]>(
    `${import.meta.env.VITE_API_URL}/api/categories`
  ) 
  setCategories(response.data)
  
} catch (error) {
  console.error(error)
}

  }


   const fetchTasks=async()=>{
try {

  const response= await axios.get<Task[]>(
    `${import.meta.env.VITE_API_URL}/api/tasks`
  ) 
  setTasks(response.data)
  
} catch (error) {
  console.error(error)
}

  }
  useEffect(()=>{
    fetchCategories();
fetchTasks();

  },[]);

 async function updateTaskStatus(id:number,completed:boolean){

  try {
    const response= await axios.patch(`${import.meta.env.VITE_API_URL}/api/task/${id}`,{completed:completed})
console.log(response.data)

await fetchTasks();
  }

    
  catch (error) {
    console.error(error);
  }

 }

 function startEditing(editTask:Task){

  setEditingTaskId(editTask.id);
  setEditTitle(editTask.title);
  setEditDescription(editTask.description ?? "");
 

 }

 async function saveTask(id:number){
    try {
    const response= await axios.patch(`${import.meta.env.VITE_API_URL}/api/task/${id}`,

      {

      title: editTitle,
      description: editDescription
      }
    );
console.log(response.data)

await fetchTasks();

setEditingTaskId(0);
  }

    
  catch (error) {
    console.error(error);
  }

 }


 async function deleteTask(id: number) {

    try {
    const response= await axios.delete(`${import.meta.env.VITE_API_URL}/api/task/${id}` );
console.log(response.data)

await fetchTasks();


  }

    
  catch (error) {
    console.error(error);
  }

}


  return (
    
      <div className="min-h-screen bg-slate-100 p-4 md:p-6 text-slate-800">
          <div className="max-w-6xl mx-auto">
     <h1 className="text-3xl font-bold text-indigo-700 mb-2">TaskFlow</h1>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <div>

           
            <TaskForm categories={categories} />
                 <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">
                Categories
              </h2>
              <div className="flex flex-wrap gap-2">
     {categories.map((category)=>{
      return(
      <span key={category.id}  className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
      {category.name}
      </span>
      );
     })}
</div>
</div>

       <CategoryForm />

          </div>

         
          <div>
            <h2 className="text-xl font-semibold text-slate-800 mb-4">
              My Tasks
            </h2>

        {tasks.map((task)=>{
      return(
      <div key={task.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 mb-3 flex flex-col gap-2">
        <p className="text-xs text-slate-400">{task.id}</p>
   
      {editingTaskId===task.id ? (
        <input type="text" value={editTitle}
        onChange={(event)=> setEditTitle(event.target.value)}  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>):
        (   <p  className={`text-lg font-semibold ${
    task.completed
      ? "line-through text-slate-400"
      : "text-slate-800"
  }`}>{task.title}</p>)}

        
        {editingTaskId===task.id ? (
          
        <textarea value={editDescription}
        onChange={(event)=> setEditDescription(event.target.value)}  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>):
        (  <p className="text-sm text-slate-600">{task.description}</p>) }
        
        
        
      
      <input type="checkbox" checked={task.completed} onChange={(event)=> updateTaskStatus(task.id,event.target.checked)}  className="w-5 h-5 accent-indigo-600 cursor-pointer" />

                  <div className="flex flex-wrap gap-2 mt-2">
      {editingTaskId === task.id ?(
        
        <>
        <button type="button" onClick={()=>saveTask(task.id)}  className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 cursor-pointer transition-colors">Save</button>
        <button type="button" onClick={()=>setEditingTaskId(0)} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-300 cursor-pointer transition-colors">Cancel</button>
        </>
      ):(
        <button type="button" onClick={()=> startEditing(task)}   className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-medium hover:bg-indigo-200 cursor-pointer transition-colors">Edit</button>
      
      )
     }

      <button type="button" onClick={()=> deleteTask(task.id)}  className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-medium hover:bg-red-200 cursor-pointer transition-colors">Delete</button>
</div>
</div>
      );
    })}

        </div>

        </div>
      </div>
    </div>
  );
}

export default App;



