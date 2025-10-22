// import React from 'react';
// import './App.css';
import React from "react";
import { Routes, Route } from "react-router-dom";
import Index from './Pages/index.jsx';
import Catalogue from './Pages/catalogue';
import Conseil from './Pages/assistantIA';
import Header from "./Composants/header.jsx";
import Welcom from "./Composants/welcom";
import User from "./Composants/userInfo"
function App() {
  return (
    <div className="bg-blue-500">
          <Header/>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/assistantIA" element={<Conseil />} />
          </Routes>
          <Welcom text="bah" name="Diallo"/>
          <Welcom text="barry" name="sow"/>
          <User name="Fathima bint hamidou" ages="23" metiers="programeuse"/>
          <User name="kadiatou" ages="22" metiers="informaticienne"/>
          
    </div>
  );

}

export default App;
