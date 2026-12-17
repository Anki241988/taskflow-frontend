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
    <form onSubmit={handleSubmit}  className="bg-white p-6 rounded-xl shadow-sm mb-6 flex flex-col gap-3">
    <h2 className="text-xl font-semibold text-slate-800 mb-2">Create Category</h2>
    <label  className="text-sm font-medium text-slate-700">Category name</label>
    <input type="text" placeholder="Enter category name" value={name} onChange={(event)=> setName(event.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"></input>
    <button type="submit" className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors mt-2">Add Category</button>
    </form>
  )
}
export default CategoryForm