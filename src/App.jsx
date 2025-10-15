// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Link,Navigate } from 'react-router-dom';

// Importa desde PAGES (Vistas principales)
import Home from './pages/Home';
import Register from './pages/Register';

// Importa desde COMPONENTS (Sub-vistas / Componentes internos)
import PersonalInfo from './components/register/PersonalInfo';
import ContactInfo from './components/register/ContactInfo';
import Confirmation from './components/register/Confirmation';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: '15px' }}>Inicio</Link> 
          <Link to="/register">Registrarse</Link> 
        </nav>
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/register" element={<Register />}> 
            <Route index element={<Navigate to="personal" replace/>} />
            {/* Rutas Anidadas - Se renderizan dentro del <Outlet /> de Register */}
            <Route path="personal" element={<PersonalInfo />} />
            <Route path="contact" element={<ContactInfo />} /> 
            <Route path="confirmation" element={<Confirmation />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;