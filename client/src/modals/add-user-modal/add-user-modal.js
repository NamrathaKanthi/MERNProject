import { useCallback, useEffect } from "react";
import "./add-user-modal.scss";
import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { apiClient } from "../../api";

export default function AddUserModal({ onClose, show, isEdit, user, refreshUsers }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [errors, setErrors] = useState("");
    const [isFormValid, setIsFormValid] = useState(false);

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
        if(!show) return;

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
    }, [show, isEdit, user, validateForm]);


    const confirmChanges = () => {
        if(!validateForm()) return;

        const formData = { name, email, age: Number(age) };
    
        if(isEdit) {
            apiClient.put(`/auth/editUser/${user._id}`, formData)
            .then(() => {
                apiClient.get("/auth/getUsers")
                .then(() => refreshUsers(),
                            onClose());
            });
        } 
        else {
            apiClient.post("/auth/addUser", formData)
            .then(() => {
                apiClient.get("/auth/getUsers")
                .then(() => refreshUsers(),
                            onClose());
            });
        }
    }

    return (
        <Modal show={show} onHide={onClose}>
            <Modal.Header closeButton>
            <Modal.Title>{isEdit? "Edit User" : "Add user"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row>
                    <form>
                        <Row className="mt-20">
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
                    
                </form>
                </Row>
            </Modal.Body>
            <Modal.Footer>
            <Button variant="secondary" onClick={onClose}>
                Close
            </Button>
            <Button variant="primary" onClick={confirmChanges}>
                {isEdit ? "Update User" : "Add User"}
            </Button>
            </Modal.Footer>
        </Modal>
    )
}