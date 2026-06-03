import React from 'react';
import Todo from './components/todo';

const myTodoItems = [
    { title: "Learn React" , id:1},
    { title: "Build a React app" , id:2},
    { title: "Deploy the app" , id:3},
    { title: "Get feedback" , id:4}
];
// suppise ye array given he (suppose db me se fetch ho rah he )jisme data hai to usko map krke todoitem me bhejna hai
// this is a method in which 

const App:React.FC=()=>{
    return (
        <div>
            <Todo items={myTodoItems} />
             
        </div>
    )
};




export default App;

 