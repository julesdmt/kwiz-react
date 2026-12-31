import React, { useEffect , useState} from 'react';
import socket from '../socket.js'

function UserName({ userName }) {

    const [pseudo, setPseudo] = useState("")
    const [message, setMessage] = useState("")

    function handleClick() {
        if (pseudo.trim() === "") {
            setMessage("Le pseudo ne peut pas être vide");
            return;
        }
        socket.emit('username', pseudo);
    };

    useEffect(() => {
        const handlePseudo = (response) => {
            setMessage(response.message);
            if (response.ok) {
                userName(response.pseudo);
            }
        }
        socket.on("username_result", handlePseudo)

        return () => {
            socket.off("username_result", handlePseudo)
        }
    }, [])


    return (
        <div className="UserName">
            <h2 style={{ color: 'white' }}>Choisir un pseudo</h2>
            <div>
                <input type="text" value={pseudo} onChange={(e) => setPseudo(e.target.value)} placeholder="Entrez votre pseudo" />
                <input type="button" onClick={handleClick} value="Valider" />
            </div>
            <div style={{ color: 'white' }}>{message}</div>
        </div>
    )
}


export default UserName;
