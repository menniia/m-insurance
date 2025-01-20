import logo from './logo.svg';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import {Landing} from './components/landing';
import {Login} from './components/login';
import {Signup} from './components/signup';
import {Quote} from './components/quote';
import './App.css';

function App() {
  return (
    <Router>
     
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element= {<Login/>}/>
        <Route path="/signup" element= {<Signup/>}/>
        <Route path="/quote" element= {<Quote/>}/>
      </Routes>
    </Router>
  );
}

export default App;
