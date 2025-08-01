import styles from './Task.module.css'
import {TbTrash} from 'react-icons/tb'
import { BsFillCheckCircleFill } from 'react-icons/bs'

export function Task({task,onCompleted,onDelete}){
    return (
        <div className={styles.task}>
            <button className={styles.checkContainer} onClick={()=>onCompleted(task.id)}>
                <div>{task.completed && (<BsFillCheckCircleFill />)}</div>
            </button>
            <p className={task.completed && (styles.textCompleted)}>{task.title}</p>
            <button className={styles.deleteBtn} onClick={()=>onDelete(task.id)}>
                <TbTrash size={20}/>
            </button>
        </div>
    )
}