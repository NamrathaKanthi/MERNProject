
import React, {useState} from "react";
import "./login.scss";
import Container from "react-bootstrap/esm/Container";
//import axios from "axios";
import { apiClient } from "../../api";
import { useNavigate } from 'react-router-dom';

export default function Login() {

    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const loginFn = async (e) => {
        e.preventDefault();
        const res = await apiClient.post("/auth/login", {
            name : username, password: password
        });

        localStorage.setItem("accessToken", res.data.accessToken);
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${res.data.accessToken}`;
        navigate('/user');
        console.log("Logging in with", username, password);
    }

    return ( 
        <Container fluid className="login-container" style={{display: 'd-flex',  justifyContent: 'center' , minHeight: '100vh', textAlign: 'center', alignItems: 'center', marginTop: '100px'}}>
            <h2>Login</h2>
            <form>
                <div className="form-group" style={{marginTop: '30px'}}>
                    <label htmlFor="username">Username:</label>
                    <input  type="text" id="username" value={username} onChange={(e) => setUserName(e.target.value)} />
                </div>
                <div className="form-group" style={{marginTop: '20px'}}>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button style={{marginTop: '40px'}} type="submit" className="btn btn-primary" onClick={loginFn}>Login</button>
            </form>
        </Container>
    );
}
