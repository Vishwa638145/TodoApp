import { BrowserRouter, Route, Routes } from "react-router-dom";


import './App.css'
import Todo from "./component/Todo";

function App() {
 

  return (
    <>
      <BrowserRouter>
        <Routes>
          
          <Route path="/todo" element={<Todo />} />
        
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
