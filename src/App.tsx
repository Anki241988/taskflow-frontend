import { useState,useEffect } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import CategoryForm from "./components/categoryForm";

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
    <>
     <h1>TaskFlow</h1>

     {categories.map((category)=>{
      return(
      <div key={category.id}>
        <p>{category.id}</p>
      <p >{category.name}</p>
      </div>
      );
     })}


        {tasks.map((task)=>{
      return(
      <div key={task.id}>
        <p>{task.id}</p>
   
      {editingTaskId===task.id ? (
        <input type="text" value={editTitle}
        onChange={(event)=> setEditTitle(event.target.value)}/>):
        (   <p >{task.title}</p>)}

        
        {editingTaskId===task.id ? (
          
        <textarea value={editDescription}
        onChange={(event)=> setEditDescription(event.target.value)}/>):
        (  <p>{task.description}</p>) }
        
        
        
      
      <input type="checkbox" checked={task.completed} onChange={(event)=> updateTaskStatus(task.id,event.target.checked)} />

      {editingTaskId === task.id ?(
        
        <>
        <button type="button" onClick={()=>saveTask(task.id)}>Save</button>
        <button type="button" onClick={()=>setEditingTaskId(0)}>Cancel</button>
        </>
      ):(
        <button type="button" onClick={()=> startEditing(task)}>Edit</button>
      
      )
     }

      <button type="button" onClick={()=> deleteTask(task.id)}>Delete</button>
</div>
      );
    })}

     <TaskForm categories={categories}  />
    <CategoryForm />

    
    </>
  )
}


export default App;
