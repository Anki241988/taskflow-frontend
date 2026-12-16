  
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
<form onSubmit={handleSubmit}>

<h1>Create Task</h1>
<label>Title</label>
<input id="title" type="text" value={title} onChange={(event)=> setTitle(event.target.value)}></input>

<label>Description</label>
<textarea id="description" value={description} onChange={(event)=> setDescription(event.target.value)}/>
<label>Category</label>
<select id="category" value={categoryId} onChange={(event)=> setCategoryId(Number(event.target.value))}>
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

<button type="submit" >Add Task</button>
</form>
);
}

export default TaskForm;