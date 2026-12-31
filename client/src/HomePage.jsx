import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import UserName from './components/UserName'
import PlayerTable from './components/PlayerTable'
import { useState, useEffect } from "react"
import socket from './socket.js'
import { useNavigate } from "react-router-dom"


function HomePage() {
    
    const [players, setPlayers] = useState([]);
    const [monPseudo, setMonPseudo] =useState(null);
    const navigate = useNavigate();

    //Je met en place le listener pour recevoir la liste des joueurs connectés depuis le serveur
    useEffect(() => {
        const handlePlayers = (list) => {
            setPlayers(list);
        }
        const handleStart = () => {
            navigate("/Quizz");
        }
        socket.on("players", handlePlayers)
        socket.on("start_quiz", handleStart)
        return () => {
            socket.off("players", handlePlayers)
            socket.off("start_quiz", handleStart)
        }  
    }, [])

    const peutJouer = monPseudo !== null && players.length >= 2;
    return (
    <div className="HomePage">
      <div className="container">
        <div className="row">
          <div className="col header">
            <h1 className="display-1 fw-bold">Kwizzz</h1>
            <p className="display-5">Interactive and Multi-User Quizz.</p>
          </div>
            <div className="row">
                <UserName userName={setMonPseudo}></UserName>
            </div>
            <div className="row">
                <PlayerTable players={players}></PlayerTable>
            </div>
            <div className="row">
                <div className="col">
                    <button className="btn btn-primary" disabled={!peutJouer} onClick={() => socket.emit('start_quiz')}>Jouer</button>
                    {!peutJouer && <p style={{ color: 'white' }}>Vous devez choisir un pseudo et attendre qu'un autre joueur se connecte pour pouvoir jouer.</p>}
                </div>
            </div>
        </div>


        <div className="row">
          <footer id="site-footer">
            <p>Copyright &copy;KWIZZZ 2026</p>
          </footer>
        </div>
      </div>
    </div>
    )
}


export default HomePage
