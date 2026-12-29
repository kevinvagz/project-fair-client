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
  const handleRegister = async()=>{
    console.log("User eneterd data");
    console.log(userData)
    const {name, email, password} = userData;
    if(!name || !email || !password){
      alert("Please fill the form completely")
    }
    else{
      // call api  to register user
      const result= await registerApi(userData)
    }
  }
  return (
    <>
      <div className='container-fluid ms-5 mt-3 mb-3'>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h5 className='text-warning fw-bold'><i className="fa-solid fa-arrow-left me-3"></i>BACK TO HOME</h5>
        </Link>
      </div>
      <div className='container-fluid bg-light' >
        <Row>
          <Col md={5} className='mb-5 ms-5 mt-5 d-flex justify-content-center align-items-center'>
            <img src={authImage} alt="" width={"70%"} />
          </Col>
          <Col md={6} className='d-flex justify-content-center align-items-center flex-column'>
            <h4 className='text-center'> <i class="fa-brands fa-stack-overflow me-3 text-warning"></i> PROJECT FAIR</h4>
            <h5 className='text-center mt-2'>SIGNUP TO YOUR ACCOUNT</h5>
            <div className='w-100 d-flex justify-content-center flex-column align-items-center'>
              <input type="text" placeholder='ENTER NAME' className='form-control w-50 rounded mt-3'
                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              />
              <input type="text" placeholder='EMAIL ID' className='form-control w-50 rounded mt-3'
                onChange={(e) => setUserData({ ...userData, email: e.target.value })} />
              <input type="password" placeholder='PASSWORD' className='form-control w-50 rounded mt-3'
                onChange={(e) => setUserData({ ...userData, password: e.target.value })} />

              <button className='btn btn-warning mt-3 w-50' onClick={handleRegister}>
                REGISTER
              </button>


            </div>
            <div>
              <p className='mt-2'>ALREADY A USER? <span style={{ color: 'blue' }}>LOGIN</span></p>
            </div>
          </Col>
        </Row>
      </div>
    </>
  )
}

export default Auth