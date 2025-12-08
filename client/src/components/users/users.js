import { useState, useEffect, useCallback } from "react";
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
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Users() {  
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAddUserModal, setShowAddUserModal] = useState(false);
    const [showDeleteUserModal, setShowDeleteUserModal] = useState(false);
    const [isEdit,setIsEdit] = useState(false);
    const [selectedUser,setSelectedUser] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;
    const navigate = useNavigate();
    const [refreshUsers] = useSearchParams();

    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = Array.isArray(users) ? users.slice(indexOfFirstUser, indexOfLastUser): [];

    const totalPages = Math.ceil(users.length / usersPerPage);

    const getUsers = useCallback(() => {
        setLoading(true);
        apiClient.get("/auth/getUsers")
        .then(res => {setUsers(res.data)
            if(Array.isArray(users.data)){
                setUsers(users.data);
            } else if(Array.isArray(res.data.users)){
                setUsers(res.data.users);
            }
            else { 
                setUsers([]);
            }
            setLoading(false);
        }).catch(err => {
            console.error("Error fetching users:", err);
            setError("Error fetching users");
            setLoading(false);  
        });
    }, [])

    useEffect(() => {
        getUsers();
    }, [refreshUsers, getUsers]);

    /* Add and edit pages */

    const addUserPage = () => {
        setIsEdit(false);
        setSelectedUser(null);
        navigate('/add-user', {
            state: {
                isEdit: false,
                user: null
            }
        });
        //refreshUsers();
    }

    /* Add and edit modal*/
    // const openAddUserModal = () => {
    //     setIsEdit(false);
    //     setSelectedUser(null);
    //     setShowAddUserModal(true);
    // }

    const closeAddUserModal = () => {
        setShowAddUserModal(false);
    }

    // const editUserModal = (user) => {
    //     setIsEdit(true);
    //     setSelectedUser(user);
    //     setShowAddUserModal(true);
    // }

    const editUser = (user) => {
        navigate(`/edit-user/${user.name}`, {
            state: {
                isEdit: true,
                user: user
            }
        });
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
                    <Button style={{margin: '20px 0px'}} variant="primary" className ="float-end" onClick={addUserPage}>
                        Add User
                    </Button>
                </Col>
                
            </Row>
            <Row>
                <div>
                    {loading && <p>Loading users...</p>}
                    {error && <p>{error}</p>}
                    {!loading && !error && users.length === 0 && <p>No users found.</p>}
                </div>
                {!loading && !error && users.length > 0 &&(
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
                                        <Dropdown.Item onClick={() => editUser(user)}><span><FontAwesomeIcon icon={faPenToSquare} /></span> Edit</Dropdown.Item>
                                        <Dropdown.Item onClick={() => deleteUserModal(user)}><span><FontAwesomeIcon icon={faTrash} /></span> Delete</Dropdown.Item>
                                    </Dropdown.Menu>
                                    </Dropdown>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                </Table>
                )}
            </Row>
            {!loading && !error && users.length > usersPerPage && (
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
            )}
            
            <AddUserModal show={showAddUserModal} onClose={closeAddUserModal} isEdit={isEdit} user={selectedUser} refreshUsers={getUsers}/>
            <DeleteUserModal show={showDeleteUserModal} onClose={closeDeleteUserModal} user={selectedUser} refreshUsers={getUsers}/>
        </Container>
    )
}
