import { useState, useEffect } from "react";
import axios from "axios";
import SingleTask from "../singletask/singleTask";

export default function TaskList() {
    const [tasks, setTasks] = useState([]);

    // Récupérer les tâches au chargement
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await axios.get("http://localhost:4567/api/tasks", { withCredentials: true });
                setTasks(response.data);
            } catch (error) {
                console.error("Impossible de récupérer les tâches :", error);
            }
        };
        fetchTasks();
    }, []);

    // Supprimer une tâche de la liste
    const handleDelete = (taskId) => {
        setTasks(prev => prev.filter(task => task.id !== taskId));
    };

    return (
        <div>
            <h2>Les tâches à accomplir !</h2>
            <ul>
                {tasks.map(task => (
                    <SingleTask key={task.id} task={task} onDelete={handleDelete} />
                ))}
            </ul>
        </div>
    );
}
