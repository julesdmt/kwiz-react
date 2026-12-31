/**
 * Created by Jérémie on 01/12/2017.
 * Updated by Jérémie Garcia on  07/12/2021 - added documentation and functions
 * Updated by Jérémie Garcia on  04/12/2022 - more docs
 * Updated by Jérémie Garcia on  08/12/2026 - more docs and simplifications
 */


const express = require('express');
const kwiz = require('./kwiz_module/kwiz_module');


//make the server and the socketsio
const app = express();
const server = require('http').createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);


const QUIZ_MESSAGE = "quiz";
const PLAYERS_MESSAGE = "players";


// Quand un client se connecte, on le note dans la console
io.on('connection', function (socket) {
    console.log('client connecté',socket.id);
    let clientID = socket.id;
    //add client to the list
    kwiz.add_client(clientID);


    //Comme je veux que la connexion se fasse que lorsque choisit un pseudo je met ses lignes en commentaire pour l'instant
    // let rand = Math.random();
    // let name = 'name_' + rand;
    // kwiz.set_client_name(clientID, name);

    // j'envoie la liste des joueurs connectés à ce client
    socket.emit(PLAYERS_MESSAGE, kwiz.get_clients_names());

    socket.on('username', function (pseudo) {
        // ici je vérifie si le pseudo est déjà pris ou pas. Si oui je renvoie un message d'erreur sinon je l'accepte et je l'ajoute à la liste des joueurs connectés.
        pseudo = pseudo.trim();

        const pris = kwiz.get_clients_names().includes(pseudo);
        if (pris) {
            socket.emit('username_result', { ok: false, message: 'pseudo déjà pris' });
        } else {
            socket.emit('username_result', { ok: true, message: 'pseudo accepté', pseudo: pseudo });
            kwiz.set_client_name(clientID, pseudo);
            socket.join('players'); // on met le joueur dans une room avec son pseudo
            // si un joueur se connecte en ajoutant un pseudo valide alors on envoie à tout le monde la liste des joueurs connectés
            io.emit(PLAYERS_MESSAGE, kwiz.get_clients_names());
        }
        console.log("Pseudo :", pseudo)
    });

    socket.on('start_quiz', function () {
        const nb_joueurs = kwiz.get_clients_names().length;
        const aUnPseudo =socket.rooms.has('players');

        if (nb_joueurs < 2 || !aUnPseudo) {
            console.log('Pas assez de joueurs pour démarrer le quiz');
            return;
        }

        console.log('Démarrage du quiz');
        //envoie le message seulement aux joueurs dans la room 'players' pour que les spectateurs ne reçoivent pas le quiz
        io.to('players').emit('start_quiz');
    });

    socket.on('get_quiz', function () {
        socket.emit(QUIZ_MESSAGE, kwiz.questions());
    });

    socket.on('disconnect', function () {
        console.log('client déconnecté', socket.id);
        kwiz.remove_client(clientID);
        // si un joueur se déconnecte alors on envoie à tout le monde la liste des joueurs connectés
        io.emit(PLAYERS_MESSAGE, kwiz.get_clients_names());
    }); 
});


server.listen(8080);



