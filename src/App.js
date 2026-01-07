// import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Clients from './components/Clients';
import Portfolio from './components/Portfolio';
import Projects from './components/Projects';
import Service from './components/Service';
function App() {
  const navstyle={
    color:'white',
    marginRight:'20px',
    fontSize:'20px',
    gap:'20px',
    justifyContent:'center'
  }
  const linkstyle={
    marginTop:'20px',
    textDecoration:'none',
    marginRight:'20px'
  }
  return (
    <div className="App">
      <BrowserRouter>
      <nav style={navstyle}>
        <Link style={linkstyle} to='/'>Home </Link>
        <Link style={linkstyle} to='/clients'>Clients </Link>
        <Link style={linkstyle} to='/portfolio'>Portfolio </Link>
        <Link style={linkstyle} to='/projects'>Projects </Link>
        <Link style={linkstyle} to='/service'>Service </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/service" element={<Service />} />
      </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
