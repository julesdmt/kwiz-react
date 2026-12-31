//Fichier qui permet d'utiliser un seul socket pour toute l'application. On peut donc l'importer dans tous les composants qui en ont besoin.
import openSocket from "socket.io-client"

const ENDPOINT = import.meta.env.VITE_SOCKET_SERVER || "http://localhost:8080"
const socket = openSocket(ENDPOINT, { transports: ['websocket'] })    

export default socket