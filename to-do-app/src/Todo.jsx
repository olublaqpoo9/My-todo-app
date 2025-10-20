import React, { useState } from 'react'

import "./Todo.css"


const Todo = () => {
      const [ task, setTask ] = useState( [ "Update new task" ] )
      const [ newtask, setNewtask ] = useState("")
      const [ edit, setEdit ] = useState(-1);
      const [search, setSearch] = useState("")

      function handleInputChange (event) {
                      setNewtask(event.target.value);
      }
      function handleSearchChange(event) { 
        setSearch(event.target.value);  }

      function addTask (){

        if (newtask.trim () ==="" ) return;
        
        if (edit !== -1 ) {

          const updatedTask = task.map ((t, i) => i === edit ? newtask : t );
          setTask (updatedTask);
          setEdit(-1);

        }
        else {
          setTask( [...task, newtask] );
        }
        

        setNewtask("");
        
        /* if(newtask.trim() !== "" ) {
            setTask(t => [...task, newtask]);
            setNewtask("");
        }

        */
      }

      function removeTask(index){
          const changedTask = task.filter((_, i) => i !== index );
          setTask(changedTask);
      }

      function editTask (index) {
        setNewtask(task[index]);
        setEdit(index);
      }


      const filteredTasks = task.filter(t => t.toLowerCase().    includes(search.toLowerCase())  
    
    );

  return (
    <div className='Todo-app' >

        <div className='todo-main' >

            <h1>Simple To-Do List</h1>
           <div>  
            <input className='input1'  type="text"  value={search} placeholder='Search tasks'onChange= {handleSearchChange}/> 
           </div>
        <div id='new-task-input' >
            <input
             type="text"  className='input2' 
             value={newtask}
             placeholder='Add new task' 
             onChange={handleInputChange}/>
             <button 
                className='add-button'
                     onClick={addTask} >
                {edit !== -1 ? "update" : "Add" }
             </button>
        </div>

        <ol>
          {filteredTasks.map((task, index)=> 
            <li className='list' key={index} >
              <span>{task}</span>
              <button className='edit' onClick={() => editTask(index)  }  >Edit</button>
              <button className='delete' onClick={()=> removeTask (index) } >
                Delete
              </button>
              
            </li>
          )}
        </ol>

        </div>
    </div>
        
  )
}

export default Todo