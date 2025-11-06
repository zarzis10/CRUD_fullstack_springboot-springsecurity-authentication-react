import { useState } from "react";
import axios from "axios";
import "./taskInput.css";

export default function TaskInput({ onTaskAdded }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if(!title.trim() || !description.trim()) {
            setError("Titre et description obligatoires.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:4567/api/tasks",
                {
                    title, 
                    description, 
                    status : "EN_COURS"
                },
                {withCredentials: true}
            );

            onTaskAdded(response.data);

            setTitle("");
            setDescription("");
        } catch(error) {
            console.error(error);
            setError("Impossible d'ajouter la tâche. Réessayez");
        }
    }

    return(
        <div>
            <div className="element">
                <h2>
                    Ajoute ta prochaine tâche 
                </h2>
                {error && <p className="error">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Titre de tâche :</label>
                        <input type="text" placeholder="Indiquez un titre de tâche explicite" value={title} onChange={(e) => setTitle(e.target.value)}></input>
                    </div>
                    <div>
                        <label>Description de tâche :</label>
                        <textarea placeholder="Décrivez en quelques mots la tâches que vous voulez créer" rows={4} onChange={(e) => setDescription(e.target.value)} value={description} ></textarea>
                    </div>
                    <button type="submit">Ajouter</button>
                </form>
                
            </div>
        </div>
    );

}