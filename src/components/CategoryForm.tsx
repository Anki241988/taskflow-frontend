import { useState } from "react"
import type { SyntheticEvent } from "react"
import axios from "axios"

 function CategoryForm() {

    const[name,setName]=useState("")

    async function handleSubmit(event: SyntheticEvent<HTMLFormElement>){
       
        event.preventDefault()

 try {
        
 const newCategory={
    name:name,
    
};

const response=await axios.post(`${import.meta.env.VITE_API_URL}/api/categories`,newCategory)

      console.log(response.data);  

       setName("");
  

    
    } 
    
    catch (error) {
        console.error(error);
    }

    }
  return (
    <form onSubmit={handleSubmit}>
    <h1>Create Category</h1>
    <label>Category name</label>
    <input type="text" placeholder="office" value={name} onChange={(event)=> setName(event.target.value)}></input>
    <button type="submit">Add Category</button>
    </form>
  )
}
export default CategoryForm