import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function EditProject() {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <i className="fa-solid fa-pen-to-square ms-3 text-danger" onClick={handleShow}></i>
            <Modal show={show} onHide={handleClose} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title className='text-success'>EDIT PROJECT</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className='row'>
                        <div className='col-md-6 mt-3'>
                            <label htmlFor="projectImg">
                                <input type="file" id="projectImg" style={{ display: 'none' }} />
                                <img src="https://cdn-icons-png.flaticon.com/512/3616/3616929.png" alt="" className='w-75' />
                            </label>
                        </div>
                        <div className='col-md-6'>
                            <div className='mt-3'>
                                <input type="text" placeholder='Project Title' className='form-control' />
                            </div>
                            <div className='mt-3'>
                                <input type="text" placeholder='Technologies Used' className='form-control' />
                            </div>
                            <div className='mt-3'>
                                <input type="text" placeholder='Github Link' className='form-control' />
                            </div>
                            <div className='mt-3'>
                                <input type="text" placeholder='Website Link' className='form-control' />
                            </div>
                            <div className='mt-3'>
                                <textarea placeholder='Project Overview' rows={4} className='form-control'></textarea>
                            </div>
                            <div>

                            </div>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        CANCEL
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        UPDATE PROJECT
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default EditProject