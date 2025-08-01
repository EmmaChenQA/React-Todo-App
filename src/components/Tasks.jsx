import styles from './Tasks.module.css'
import {Task} from './Task.jsx'
export function Tasks({tasks,onCompleted,onDelete}){
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(tasks=>tasks.completed).length;
    return (
        <section className={styles.tasks}>
            <header className={styles.header}>
                <div>
                    <p>Create tasks</p>
                    <span>{totalTasks}</span>
                </div>
                <div>
                    <p className={styles.textPurple}>Completed</p>
                    <span>{completedTasks} of {totalTasks}</span>
                </div>
            </header>
            <div className={styles.list}>
                {tasks.map((task) => (
                    <Task key={task.id} task={task} onCompleted={onCompleted} onDelete ={onDelete}/>
                    ))}
                
            </div>
        </section>
    )
}