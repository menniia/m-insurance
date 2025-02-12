import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import InsurancePage from './pages/InsurancePage';
import BlogPage from './pages/BlogPage';
import Login from './pages/loginPage';
import SignUp from './pages/signupPage';
import Getquote from './pages/getaquotePage'
import Forgot from './pages/forgetpasswordPage';
import ChangePass from './pages/changepassword';
import CheckPolicy from './pages/CheckPolicy';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<InsurancePage />} />
        <Route path="/blog-page" element={<BlogPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/getquote" element={<Getquote/>}/>
        <Route path="/forgetpass" element={<Forgot/>}/>
        <Route path="/changepass" element={<ChangePass/>} />
        <Route path='/check-policy' element={<CheckPolicy />} />
      </Routes>
    </Router>
  );
}

export default App;

