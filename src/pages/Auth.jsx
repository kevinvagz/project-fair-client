import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import authImage from '../assets/image2.png'
import { registerApi } from '../services/allApi'

function Auth() {
  // create a state to hold all input values
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleRegister = async () => {
    console.log("User eneterd data");
    console.log(userData)
    const { name, email, password } = userData;
    if (!name || !email || !password) {
      alert("Please fill the form completely")
    }
    else {
      // call api to register user
      const result = await registerApi(userData)
    }
  }

  return (
    <div className='container py-4'>
      <div className='mb-3'>
        <Link to="/" className='text-decoration-none'>
          <h5 className='text-warning fw-bold d-inline-flex align-items-center mb-0'>
            <i className="fa-solid fa-arrow-left me-2"></i>BACK TO HOME
          </h5>
        </Link>
      </div>

      <div className='bg-light rounded shadow-sm p-4 p-md-5'>
        <Row className='align-items-center g-4'>
          <Col md={6} className='d-flex justify-content-center align-items-center'>
            <img src={authImage} alt="Project Fair authentication" className='img-fluid' style={{ maxWidth: '75%' }} />
          </Col>

          <Col md={6} className='d-flex justify-content-center align-items-center flex-column'>
            <h4 className='text-center fw-bold'>
              <i className="fa-brands fa-stack-overflow me-2 text-warning"></i>PROJECT FAIR
            </h4>
            <h6 className='text-center text-muted mt-1 mb-3'>SIGN UP TO YOUR ACCOUNT</h6>

            <div className='w-100 d-flex flex-column align-items-center' style={{ maxWidth: '380px' }}>
              <input
                type="text"
                placeholder='Enter Name'
                className='form-control rounded mt-3'
                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              />
              <input
                type="email"
                placeholder='Email ID'
                className='form-control rounded mt-3'
                onChange={(e) => setUserData({ ...userData, email: e.target.value })}
              />
              <input
                type="password"
                placeholder='Password'
                className='form-control rounded mt-3'
                onChange={(e) => setUserData({ ...userData, password: e.target.value })}
              />

              <button className='btn btn-warning fw-semibold mt-4 w-100' onClick={handleRegister}>
                REGISTER
              </button>
            </div>

            <p className='mt-3 mb-0'>
              Already a user? <span className='text-primary fw-semibold' style={{ cursor: 'pointer' }}>Login</span>
            </p>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Auth
