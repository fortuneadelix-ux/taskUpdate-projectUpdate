import './App.css';
import menu from './Menu';

import { useState } from 'react';

function SearchBar({filterText, onFilterTextChange,onAddTask,onCancel, isAdding, showButton})
{

  //SearchBar component that allows users to search, add new tasks and cancel the addition of a new task

  return(
    <div
    className='searchBar'
    >
      <input
        type='text'
        placeholder={ isAdding ? 'Add a new task...' : 'Search...'}
        value={filterText}
        onChange={(e) => {
          onFilterTextChange(e.target.value)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && isAdding) {
            onAddTask();
          }
          if (e.key === 'Enter' && !isAdding) {
            filterText('');
          }
        }}
      />
      <br/>
      {
        showButton && 
        <>
          <MyButton text="+" onClick={onAddTask}/>
          <MyButton text="x" onClick={onCancel}/>
        </>
      }
    </div>
  )
}

function MyButton({text, onClick}){
  return(
    <button className='myButton' onClick={onClick}>{text}</button>
  )
}

//Initial list of tasks that will be displayed in the app

let initialTasks = []


function ShowDifferentTasks({tasksList, onTaskChange, isCompletedOnly, setIsCompletedOnly, filter})
{
 /*
    Show different tasks based on the filter and the isCompletedOnly state.
    If the filter is not empty, it will show only the tasks that match the filter.
    If the filter is empty, it will show all the tasks based on the isCompletedOnly state.
  */

  if (tasksList.length === 0)
  {
    return <h3 style={{color: 'red'}}>No tasks found</h3>
  }

  if (filter)
  {
    tasksList = tasksList.filter((task) => task.name.toLowerCase().indexOf(filter.toLowerCase()) !== -1
    );
    if(tasksList.length === 0)
    {
      return <h3 style={{color: 'red'}}>No tasks found</h3>
    }
  }
  else
  {
    tasksList = tasksList.filter((task) => 
      isCompletedOnly ? task.isCompleted: !task.isCompleted);
  }
  const tasks = tasksList.map((task) => (
        <>
        <label key = {task.id}>
          <input 
            type="checkbox"
            checked = {task.isCompleted}
            onChange = {(e) => {
              onTaskChange(task.id)
            }}
          />
          {task.name}
        </label>
        <br/>
    </>
    ))

    return(
      <div className='taskList'>
        <label>
          <input 
            type="checkbox"
            checked = {isCompletedOnly}
            onChange = {(e) => {
              setIsCompletedOnly(e.target.checked)
            }}
          />
          Show completed tasks only
        </label>
        <br/>
        {tasks}
      </div>
    )


}


function App()
{ 
  const [tasksList, setTasksList] = useState(initialTasks);
  const [isCompletedOnly, setIsCompletedOnly] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const changeList = (id) => {
    const newList = tasksList.map((task) => {
      if (task.id === id)
      {
        return {...task, isCompleted: !task.isCompleted}
      }
      return task;
    })
    setTasksList(newList);
  }

  const addTask = () => {
    if(newTaskName.trim() === '')
      return;
    const newTask = {
      name: newTaskName,
      isCompleted: false,
      id: Date.now(),
    }
    setTasksList([newTask, ...tasksList]);
    setNewTaskName('');
    setIsAdding(false);
  }

  const cancelAdding = () => {
    setIsAdding(false);
    setNewTaskName('');
  }

  return(
    <div className='App'>
      <SearchBar 
      filterText={filterText} 
      onFilterTextChange={setFilterText}
      showButton={false}
      />

      <div> 
        <MyButton
          className = "menuButton"
          text='📋'
          onClick= {false}
        
        />
      </div>

      {isAdding ?
      (<SearchBar
        className = "addTaskBar"
        filterText={newTaskName} 
        onFilterTextChange={setNewTaskName}
        onAddTask={addTask}
        isAdding={true} 
        onCancel={cancelAdding}
        showButton={true}
      />)
      :
      (<MyButton 
        className="addButton" 
        text="+" 
        onClick={() => setIsAdding(true)}
      />)}

      <ShowDifferentTasks
      tasksList={tasksList} 
      isCompletedOnly={isCompletedOnly} 
      onTaskChange={changeList} 
      setIsCompletedOnly={setIsCompletedOnly} 
      filter={filterText}
      />
        

    </div>
  )
}

export default App;