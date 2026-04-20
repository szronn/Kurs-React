
interface Props {
    task: string;
    done: boolean;
    doneCallback: () => void;
    deleteCallback: () => void; 
}

function TodoItem({task, done, doneCallback, deleteCallback} : Props) {
    let textClass = !done ? "task" : "crossed-task";
    return (
        <div className="todo-item">
            <span className={textClass}>{task}</span>
            <div className="todo-buttons">
                <button className="done-button" onClick={doneCallback}>
                    done
                </button>
                <button className="delete-button" onClick={deleteCallback}>
                    delete
                </button>
            </div>   
        </div>
    )
}

export default TodoItem