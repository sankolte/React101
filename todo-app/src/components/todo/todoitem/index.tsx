import React from "react";

import "./style.css";

interface TodoItemProps {
    title?:string ;
}

const TodoItem: React.FC<TodoItemProps> = (props) => {
    return  <li className="todo-item">{props.title}</li>;
};


export default TodoItem;
