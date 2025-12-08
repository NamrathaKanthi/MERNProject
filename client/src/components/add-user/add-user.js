import { useCallback, useEffect, useState } from "react";
import "./add-user.scss";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { apiClient } from "../../api";
import { useNavigate, useLocation } from "react-router-dom";
import Container from "react-bootstrap/esm/Container";

export default function AddUser() {

    const { state } = useLocation();
    const refreshUsers = state?.refreshUsers;
    const user = state?.user;
    const isEdit = state?.isEdit || false;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [errors, setErrors] = useState("");
    const [isFormValid, setIsFormValid] = useState(false);

    const navigate = useNavigate();

    const validateForm = useCallback(() => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = "Name is required";
        if (!email.trim()) newErrors.email = "Email is required";
        else if (!email.includes('@')) newErrors.email = "Email is invalid";
        if (!age.trim()) newErrors.age = "Age is required";
        else if (isNaN(age) || Number(age) <= 0) newErrors.age = "Age must be a positive number";
       setErrors(newErrors);
       const isValid = Object.keys(newErrors).length === 0;
       setIsFormValid(isValid);
        return isValid
    }, [name, email, age]);

    useEffect(() => {
        if (isEdit && user) {
            setName(user.name);
            setEmail(user.email);
            setAge(user.age ? String(user.age) : "");
        } else {
            setName("");
            setEmail("");
            setAge("");
        }
        validateForm();
        setErrors({})
    }, [isEdit, user, validateForm]);


    const confirmChanges = () => {
        if(!validateForm()) return;

        const formData = { name, email, age: Number(age) };
    
        if(isEdit) {
            apiClient.put(`/auth/editUser/${user._id}`, formData)
            .then(() => {
                apiClient.get("/auth/getUsers")
                .then(() => refreshUsers(),
                            navigate('/user?refresh=true'));
            });
        } 
        else {
            apiClient.post("/auth/addUser", formData)
            .then(() => {
                apiClient.get("/auth/getUsers")
                .then(() => refreshUsers(),
                            navigate('/user?refresh=true'));
            });
        }
    }

    return (
        <Container className="center-container">
            <Row className="centered-div">
                <Form>
                    <Row style={{margin: '20px 0px'}}>
                        <Col md={3}>
                            <label style={{display: 'flex', justifyContent: 'center', alignContent: 'left'}}>Name:</label>
                        </Col>
                        <Col md={4}>
                                <input  type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                        />
                        {errors.name && <p style={{ color: 'red',margin: '10px 0px' }}>{errors.name}</p>}
                        </Col>
                    </Row>

                    <Row style={{margin: '20px 0px'}}>
                        <Col md={3}>
                            <label style={{display: 'flex', justifyContent: 'center', alignContent: 'left'}}>Email:</label>
                        </Col>
                        <Col md={4}>
                            <input type="email" 
                                value={email} 
                                onChange={e => setEmail(e.target.value)} />
                            {errors.email && <p style={{ color: 'red',margin: '10px 0px' }}>{errors.email}</p>}
                        </Col>
                    </Row>

                    <Row>
                        <Col md={3}>
                            <label style={{display: 'flex', justifyContent: 'center', alignContent: 'left'}}>Age:</label>
                        </Col>
                        <Col md={4}>
                            <input type="age" value={age} 
                            onChange={e => setAge(e.target.value)} />
                            {errors.age && <p style={{ color: 'red',margin: '10px 0px' }}>{errors.age}</p>}
                        </Col>
                    </Row>
                </Form>
                 <Button variant="secondary" onClick={() => navigate('/user')} style={{margin: '20px 10px 0px 0px'}}>
                    Close
                </Button>
                <Button variant="primary" onClick={confirmChanges} style={{margin: '20px 0px'}}>
                    {isEdit ? "Update User" : "Add User"}
                </Button>
            </Row>
        </Container>
    )
}