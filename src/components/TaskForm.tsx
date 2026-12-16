  
  import { useState } from "react";
  import type {Category} from "../App"
  import axios from "axios";
  import type { SyntheticEvent } from "react";


  

  interface TaskFormProps{
     categories:Category[];
  }

function TaskForm({categories}: TaskFormProps){

      const[title,setTitle]=useState<string>("");
  const[description,setDescription]=useState<string>("");
  const[categoryId,setCategoryId]=useState<number>(0)

console.log(title,description)
console.log(description)

async function handleSubmit(event: SyntheticEvent<HTMLFormElement>){

    try {
        event.preventDefault()
 const newTask={
    title:title,
    description:description,
    categoryId:categoryId
};

const response=await axios.post(`${import.meta.env.VITE_API_URL}/api/tasks`,newTask)

      console.log(response.data);  

       setTitle("");
    setDescription("");
    setCategoryId(0);

    
    } 
    
    catch (error) {
        console.error(error);
    }
    



}
return(
<form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-6 flex flex-col gap-3">

<h1 className="text-xl font-semibold text-slate-800 mb-2">Create Task</h1>
<label className="text-sm font-medium text-slate-700">Title</label>
<input id="title" type="text" value={title} onChange={(event)=> setTitle(event.target.value)}  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"></input>

<label className="text-sm font-medium text-slate-700">Description</label>
<textarea id="description" value={description} onChange={(event)=> setDescription(event.target.value)}  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
<label className="text-sm font-medium text-slate-700">Category</label>
<select id="category" value={categoryId} onChange={(event)=> setCategoryId(Number(event.target.value))}  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
<option value={0}>Select Category</option>
{
    categories.map((item)=>{

        return(

            <option key={item.id} value={item.id}>
                {item.name}
            </option>
        )
    })
}    
</select>

<button type="submit" className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors mt-2">Add Task</button>
</form>
);
}

export default TaskForm;