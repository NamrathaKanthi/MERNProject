import { useState, useEffect } from "react";
import "./users.scss";
// import axios from "axios";
import { apiClient } from "../../api";
import AddUserModal from "../../modals/add-user-modal/add-user-modal";
import DeleteUserModal from "../../modals/delete-modal/delete-modal";
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'; 
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { faEllipsisVertical } from '@fortawesome/free-solid-svg-icons'; 
import Table from 'react-bootstrap/Table';
import Pagination from 'react-bootstrap/Pagination';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Dropdown from 'react-bootstrap/Dropdown';

export default function Users() {  
    const [users, setUsers] = useState([]);
    const [showAddUserModal, setShowAddUserModal] = useState(false);
    const [showDeleteUserModal, setShowDeleteUserModal] = useState(false);
    const [isEdit,setIsEdit] = useState(false);
    const [selectedUser,setSelectedUser] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;

    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

    const totalPages = Math.ceil(users.length / usersPerPage);

    const getUsers = () => {
        apiClient.get("/auth/getUsers")
        .then(users => setUsers(users.data));
    }

    useEffect(() => {
        getUsers();
    }, []);

    /* Add and edit modal*/
    const openAddUserModal = () => {
        setIsEdit(false);
        setSelectedUser(null);
        setShowAddUserModal(true);
    }

    const closeAddUserModal = () => {
        setShowAddUserModal(false);
    }

    const editUserModal = (user) => {
        setIsEdit(true);
        setSelectedUser(user);
        setShowAddUserModal(true);
    }

    /* Delete modal */
    const deleteUserModal = (user) => {
        setSelectedUser(user);
        setShowDeleteUserModal(true);
    }

    const closeDeleteUserModal = () => {
        setShowDeleteUserModal(false);
    }


    return (
        <Container fluid>
            <Row>
                <Col><h1 style={{margin: '20px 0px'}}>React Project</h1></Col>
                <Col>
                    <Button style={{margin: '20px 0px'}} variant="primary" className ="float-end" onClick={openAddUserModal}>
                        Add User
                    </Button>
                </Col>
                
            </Row>
            <Row>
                <Table className='table' striped bordered hover>
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                        { currentUsers.map((user) => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                            <td>
                                <Dropdown>
                                    <Dropdown.Toggle id="dropdown-basic" style={{background: 'transparent', border: 'none', color: 'black'}}>
                                       <FontAwesomeIcon icon={faEllipsisVertical} />
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu>
                                        <Dropdown.Item onClick={() => editUserModal(user)}>Edit <span><FontAwesomeIcon icon={faPenToSquare} /></span></Dropdown.Item>
                                        <Dropdown.Item onClick={() => deleteUserModal(user)}>Delete <span><FontAwesomeIcon icon={faTrash} /></span></Dropdown.Item>
                                    </Dropdown.Menu>
                                    </Dropdown>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                </Table>
            </Row>
            <Row>
                <div style={{margin: '20px 0px'}} className="d-flex justify-content-end">
                    <Pagination>
                        {[...Array(totalPages)].map((_, idx) => (
                        <Pagination.Item key={idx + 1} active={idx + 1 === currentPage} onClick={() => setCurrentPage(idx + 1)} >
                    {idx + 1}
                        </Pagination.Item>
                    ))}
                    </Pagination>
                </div>
                
            </Row>
            

            <AddUserModal show={showAddUserModal} onClose={closeAddUserModal} isEdit={isEdit} user={selectedUser} refreshUsers={getUsers}/>
            <DeleteUserModal show={showDeleteUserModal} onClose={closeDeleteUserModal} user={selectedUser} refreshUsers={getUsers}/>
        </Container>
    )
}
