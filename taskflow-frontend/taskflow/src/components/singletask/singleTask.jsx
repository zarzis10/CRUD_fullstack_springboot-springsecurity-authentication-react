import "./singleTask.css";
import axios from "axios";

export default function SingleTask({ task, onDelete }) {

    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:4567/api/tasks/${task.id}`, { withCredentials: true });
            onDelete(task.id); // prévenir le parent pour mettre à jour la liste
        } catch (error) {
            console.error("Impossible de supprimer la tâche :", error);
        }
    };

    return(
        <div>
            <div className="center">
                <div className="single-task">
                    <div className="task-id">
                        {task.id}
                    </div>
                    <div className="task-content">
                        <span>{task.title}</span>
                        <p>{task.description}</p>
                    </div>
                    <div className="task-actions">
                        <button className="btn status-btn" >
                            ✔
                        </button>
                        <button className="btn edit-btn" >
                            ✎
                        </button>
                        <button className="btn delete-btn" onClick={handleDelete}>
                            🗑
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}