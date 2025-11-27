
import React, {useState} from "react";
import "./signup.scss";
import Container from "react-bootstrap/esm/Container";
//import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";
import { apiClient } from "../../api";

export default function Signup() {

    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const signupFn = async (e) => {
        e.preventDefault();
        console.log("Logging in with", userName, password);
        await apiClient.post("/auth/register", {
            name : userName, email: email, password: password
        })
        .then((res) => {
            console.log(res.data);
            navigate('/login');
        });
    }

    return ( 
        <Container fluid className="login-container" style={{display: 'd-flex',  justifyContent: 'center' , minHeight: '100vh', textAlign: 'center', alignItems: 'center', marginTop: '100px'}}>
            <h2>Login</h2>
            <form>
                <div className="form-group" style={{marginTop: '30px'}}>
                    <label htmlFor="username">Username:</label>
                    <input  type="text" id="username" value={userName} onChange={(e) => setUserName(e.target.value)} />
                </div>
                <div className="form-group" style={{marginTop: '20px'}}>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-group" style={{marginTop: '20px'}}>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button style={{marginTop: '40px'}} type="submit" className="btn btn-primary" onClick={signupFn}>Register</button>
            </form>
            <p>Already have an account?</p>
            <Link to="/login">Login here</Link>
        </Container>
    );
}
