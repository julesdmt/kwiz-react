import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from './HomePage.jsx'
import QuizzPage from './QuizzPage.jsx'


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/Quizz" element={<QuizzPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}


export default App





