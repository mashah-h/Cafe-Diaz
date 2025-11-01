import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import About from './pages/about';
import Home from './pages/home';
import Banner from './components/banner';
import Menu from './pages/menu';
import Navbar from './components/navbar';
import Footer from './components/footer';
import './App.css';

function App(){
  return(
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/banner" element={<Banner />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App;