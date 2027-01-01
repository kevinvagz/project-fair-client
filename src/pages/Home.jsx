import React from 'react'
import { Col, Row } from 'react-bootstrap'
import firstImage from '../assets/image1.png'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'

function Home() {
  return (
    <>
      <div className='container-fluid bg-success py-5 d-flex align-items-center' style={{ minHeight: '85vh' }}>
        <div className='container'>
          <Row className='align-items-center g-4'>
            <Col md={6} className='d-flex flex-column justify-content-center'>
              <h2 className='text-light fw-bold'>PROJECT FAIR</h2>
              <p className='text-light fs-5 mt-2 mb-4'>
                One stop destination for all software projects
              </p>
              <div>
                <Link to="/auth" className='btn btn-outline-light fw-semibold px-4 py-2'>
                  GET STARTED <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </Col>
            <Col md={6} className='d-flex justify-content-center'>
              <img src={firstImage} alt="Project Fair showcase" className='img-fluid' style={{ maxWidth: '80%' }} />
            </Col>
          </Row>
        </div>
      </div>

      <div className='container py-5'>
        <h3 className='text-center fw-bold mb-4'>EXPLORE YOUR PROJECTS</h3>
        <marquee scrollAmount={10}>
          <div className='d-flex gap-4 py-3'>
            <div style={{ width: '360px', flexShrink: 0 }}>
              <ProjectCard />
            </div>
            <div style={{ width: '360px', flexShrink: 0 }}>
              <ProjectCard />
            </div>
            <div style={{ width: '360px', flexShrink: 0 }}>
              <ProjectCard />
            </div>
          </div>
        </marquee>
        <div className='text-center mt-4'>
          <Link to="/project" className='text-decoration-none'>
            <h5 className='text-warning fw-bold d-inline-block'>SEE MORE PROJECTS</h5>
          </Link>
        </div>
      </div>
    </>
  )
}

export default Home
