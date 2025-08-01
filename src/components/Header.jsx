import styles from './Header.module.css';
import todoLogo from '../assets/logo.svg';
import { AiOutlinePlusCircle } from "react-icons/ai";
import {useState} from 'react';

export function Header({onNewTask}){
    const [newTaskTitle, setNewTaskTitle] = useState('');
    function handleSubmit(event){
        event.preventDefault();
        onNewTask(newTaskTitle);
        setNewTaskTitle('')
    }
    function onChangeTitle(event){
        setNewTaskTitle(event.target.value)
    }
    return (
        <header className ={styles.header}>
            <img src={todoLogo} alt="logo"/>
            <form className={styles.newTaskForm} onSubmit={handleSubmit}>
                <input type="text" placeholder="Add a new task" onChange={onChangeTitle} value={newTaskTitle}/>
                <button>Create
                    <AiOutlinePlusCircle size={20}/>
                </button>
            </form>
        </header>
    )
}