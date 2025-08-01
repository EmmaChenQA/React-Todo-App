import { useState ,useEffect} from 'react'
import {Header} from './components/Header'
import {Tasks} from './components/Tasks'
import {Alert} from './components/Alert'

const LOCAL_STORAGE_KEY="todo:savedTasks"
function App() {
  const [tasks, setTasks] =useState([]);
  const [alertMsg, setAlertMsg] = useState('');
  function handleNewTask(taskTitle){
    if(taskTitle.trim() ===''){
      setAlertMsg('Were you trying to write something... but didn’t?');
      return;
    }
    setAndSaveTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: taskTitle,
        isCompleted: false
      }
    ])
    setAlertMsg('');
  }


  function setAndSaveTasks(newTasks){
    setTasks(newTasks);
    localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(newTasks))
  }
  function loadSavedTasks(){
    const loadData = localStorage.getItem(LOCAL_STORAGE_KEY);
    loadData &&(setTasks(JSON.parse(loadData)))
  }
  useEffect(()=>{
    loadSavedTasks()
  },[])
  function toggleTaskById(taskId){
    const newTasks = tasks.map(task=>{
      if(task.id===taskId){
        return (
          {
            ...task,
            completed: !task.completed
          })
      }
      return task;
    })
    setAndSaveTasks(newTasks);
  }
  function deleteTaskById(taskId){
    const newTask = tasks.filter(task=> task.id !== taskId);
    setAndSaveTasks(newTask);

  }
 
  return (
    <>
      <Header onNewTask={handleNewTask}/>
      {alertMsg && (
          <Alert 
            message={alertMsg} 
            onClose={() => setAlertMsg('')} 
          />
        )}
        <Tasks 
            tasks={tasks}
            onCompleted={toggleTaskById}
            onDelete = {deleteTaskById}
        />
    </>
    )

}

export default App
