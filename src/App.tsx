import { useState,useEffect } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";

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
      <p >{task.title}</p>
        <p>{task.description}</p>
      <p >{task.completed}</p>
      </div>
      );
     })}


     <TaskForm categories={categories}/>
    </>
  )
}

export default App;
