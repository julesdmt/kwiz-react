import './App.css'
import { useState, useEffect } from "react"
import socket from './socket.js'
import 'bootstrap/dist/css/bootstrap.css'
import QuestionsComponent from './components/Questions'



function QuizzPage() {
    const [questions, setQuestions] = useState([])


  const handleQuiz = (data) => {
      setQuestions(data.quiz);
  };


  useEffect(() => {
    //On met en place le listener quand le composant se monte (une fois)
    socket.on("quiz", handleQuiz);
    socket.emit("get_quiz");


    //on supprime le listener quand le composant est démonté.
    return () => {
      socket.off("quiz", handleQuiz);
    };
  }, []); // Tableau vide array => exécuté une seule fois


  return (
    <div className="QuizzPage">
      <div className="container">
        <div className="row">
          <div className="col header">
            <h1 className="display-1 fw-bold">Kwizzz</h1>
            <p className="display-5">Interactive and Multi-User Quizz.</p>
          </div>
        </div>


        <div className="row">
          <QuestionsComponent questions={questions}></QuestionsComponent>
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


export default QuizzPage

