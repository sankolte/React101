import React from "react";

import TodoItem from "./todoitem";


interface TodoItem{
    id:number;
    title:string;

}

interface TodoProps{
    items:TodoItem[];
}


const Todo: React.FC<TodoProps> = (props) => {
    return (
        <div>
            <ol>
                {props.items.map((item) => (
                    <TodoItem key={item.id} title={item.title} />
                    
                ))}
            </ol>
        </div>
    )
}

export default Todo;

  