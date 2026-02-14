import './App.css';
import Title from './components/header/Title';
import Menu from './components/header/Menu';
import Home from './components/Home';
import Avocats from './components/Avocats';
import Dossiers from './components/Dossiers';
import Client from './components/Client';
import Login from "./components/Login";
import { Routes, Route } from 'react-router-dom';
import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className='App'>
      {isLoggedIn ? (
        <>
          <Title />
          <Menu />
          <main>
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/avocats" element={<Avocats />} />
              <Route path="/dossiers" element={<Dossiers />} />
              <Route path="/clients" element={<Client />} />
            </Routes>
          </main>
        
        </>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
