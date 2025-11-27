import React from "react";
import axios from "axios";
import "./delete-modal.scss";
import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

export default function DeleteUserModal({ onClose, show, user, refreshUsers }) {
    const [userName, setUserName] = useState("");

    const deleteUser = () => {
        axios.delete(`/deleteUser/${user._id}`)
        .then(() => {
            axios.get("/getUsers")
            .then(() => refreshUsers());
        });
        onClose();
    }

    return (
        <Modal show={show} onHide={onClose}>
            <Modal.Header closeButton>
                <Modal.Title>Delete Modal</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p>Are you sure you want to delete {userName}?</p>
            </Modal.Body>
            <Modal.Footer>
            <Button variant="secondary" onClick={onClose}>
                Close
            </Button>
            <Button variant="primary" onClick={deleteUser}>
                Confirm
            </Button>
            </Modal.Footer>
        </Modal>
    )
}