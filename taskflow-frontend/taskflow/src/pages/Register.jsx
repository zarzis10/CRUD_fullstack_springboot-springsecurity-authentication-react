import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import "./auth.css";

export default function Register({ setIsAuthenticated }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:4567/api/register",
        { username, password, role },
        { withCredentials: true } // si tu veux connexion automatique après inscription
      );
      setIsAuthenticated(true);
      navigate("/tasks");
    } catch (err) {
        console.log(err);
        setError("Erreur lors de l'inscription");
    }
  };

  return (
    <div className="auth-container">
        <h2>Inscription</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleRegister}>
            <input type="text" placeholder="Nom d'utilisateur" value={username} onChange={e=>setUsername(e.target.value)} required />
            <input type="password" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)} required />
            <select value={role} onChange={e=>setRole(e.target.value)}>
                <option value="USER">USER</option>
                <option value="ADMIN">ADMINISTRATOR</option>
            </select>
            <button type="submit">S'inscrire</button>
        </form>
        <p className="auth-link">
            Pas encore de compte ?{" "}
            <Link to="/login" className="link">
                Connectez-vous ici
            </Link>
        </p>
    </div>
  );
}
