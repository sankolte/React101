# What i have seen so far .....

> `Modularity` is imp what we do is 
- firstly create a foder for components 
- then a one more folder for like what are we actually doing 
- now each componets like ***todoitem *** 
so now inside todoitem make index.tsx which will have evrythinng like a component and then export this component 
- u can also make a css file hrer itself in this folder and import that in index.tsx of this component 
- now have to make ***one  app.tsx for overall all compnents ***
- This is where u import this outer index.tsx of all componets like one for the `todo` like
```import Todo from './components/todo';```

> this is how everything works 

> agar humne aur kuch overall css lagani he for whole todo foledrke files so mae one style.css todoitem ke bahar for only todo folder
and then import it in app.tsx 

# props >> bhai props humesha parent to child haa like see hum basically humare main comppnent jaha banaya he waah karte like sab kuch setup props ka and then parent file me hum actually props pass karte

> see todoitem ke index.tsx  me hunme 

`interface TodoItemProps {
    title?:string ;
}

const TodoItem: React.FC<TodoItemProps> = (props) => {
    return  <li className="todo-item">{props.title}</li>;
};`

and bahar parent wale index.tsx me humne actually pass kiya title

<TodoItem title="Learn React" />
aisa >>>>>>>>>>>>>>

`Each parent component can pass some info to its child component by giving props`