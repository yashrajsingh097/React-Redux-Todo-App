import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm(){
    const [task, setTask] = useState("");
    const dispatch = useDispatch();

    const submitHandler = (evt)=>{
        evt.preventDefault();
        console.log(task);
        if(evt.target[0].value.trim() === ""){
            alert("Please enter a task");
            return;
        }
        dispatch(addTodo(task));
        setTask("");
    };

    return(
        <>
         <form className="form" onSubmit={submitHandler}>
            <input 
              type="text"
              placeholder="Enter your task"
              value={task}
              onChange={(e) =>setTask(e.target.value)}>
            </input>
           
            <button>Add Task</button>
         </form>
        </>
    )
}
