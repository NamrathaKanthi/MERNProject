import { Route, Routes } from 'react-router-dom';
import './App.scss';
import Users from "./components/users/users.js";
import Login from './components/login/login.js';
import Signup from './components/signup/signup.js';
import ProtectedRoute from './protected-route.js';
import { apiClient } from './api.js';

function App() {
  const token = localStorage.getItem("accessToken");
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
  return (
   <Routes>
    <Route path= '/' element = {<Signup /> } />
    <Route path = '/login' element = {<Login /> } />
    <Route path= '/user' element= { <ProtectedRoute><Users /></ProtectedRoute> } />
      
      
   </Routes>
  );
}

export default App;
