import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";
import "./Todo.css";

export default function Todo(){
  const todos = useSelector((state) => state.todos.todos);
  console.log(todos);
  const dispatch = useDispatch();

  const clickHandler = (id)=>{
    console.log("delete", id);
    dispatch(deleteTodo(id));
  }

  const markHandler = (id) =>{ 
    console.log(markAsDone, id);
    dispatch(markAsDone(id))
  }
    return(
        <><div className="app-container">
          <AddForm/>
          <h3>Modern Todo App</h3>
          <ul>
            {todos.map((todo) => (
                <li key={todo.id}
                 style={{
                    textDecoration: todo.isDone ? "underline" : "none"
                 }}><span className="task-text">{todo.task}</span>
                <button  className="delete-btn" onClick={()=>clickHandler(todo.id)}>Delete</button>
                <button className="done-btn" onClick={() => markHandler(todo.id)}>markAsDone</button>
                </li>
            ))}
          </ul>
          </div>
        </>
    )
}