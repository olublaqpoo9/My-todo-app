import React from 'react'
import { useState } from 'react'

const Todo = () => {
      const [ task, setTask ] = useState( [ "Update new task" ] )
      const [ newtask, setNewtask ] = useState("")
      const [ edit, setEdit ] = useState(-1);

      function handleInputChange (event) {
                      setNewtask(event.target.value);
      }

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


  return (
    <div className='Todo-app' >
        <h1>To-Do List</h1>

        <div>
            <input
             type="text" 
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
          {task.map((task, index)=> 
            <li key={index} >
              <span>{task}</span>
              <button onClick={() => editTask(index)  }  >Edit</button>
              <button onClick={()=> removeTask (index) } >
                Delete
              </button>
              
            </li>
          )}
        </ol>

    </div>
  )
}

export default Todo