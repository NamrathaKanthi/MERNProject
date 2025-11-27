import React, { useEffect } from "react";
import axios from "axios";
import "./add-user-modal.scss";
import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function AddUserModal({ onClose, show, isEdit, user, refreshUsers }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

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
    }, [show]);

    const confirmChanges = () => {
        if(isEdit) {
            axios.put(`/editUser/${user._id}`, { name: name, email: email, age: Number(age) })
            .then(() => {
                axios.get("/getUsers")
                .then(() => refreshUsers());
            });
        } else {
        axios.post("/addUser", { name: name, email: email, age: Number(age) })
        .then(() => {
            axios.get("/getUsers")
            .then(() => refreshUsers());
        });
        }
        setName("");
        setEmail("");
        onClose();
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
                                    onChange={(e) => setName(e.target.value)}
                            />
                            </Col>
                        </Row>

                        <Row style={{margin: '20px 0px'}}>
                            <Col md={3}>
                                <label style={{display: 'flex', justifyContent: 'center', alignContent: 'left'}}>Email:</label>
                            </Col>
                            <Col md={4}>
                                <input type="email" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} />
                            </Col>
                        </Row>

                        <Row>
                            <Col md={3}>
                                <label style={{display: 'flex', justifyContent: 'center', alignContent: 'left'}}>Age:</label>
                            </Col>
                            <Col md={4}>
                                <input type="age" value={age} onChange={(e) => setAge(e.target.value)} />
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