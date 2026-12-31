import React from 'react'
import ProjectCard from '../components/ProjectCard'

function Project() {
  return (
    <div className='container py-5'>
      <h3 className='text-center text-warning fw-bold mb-4'>EXPLORE PROJECTS</h3>

      <div className='row justify-content-center mb-5'>
        <div className='col-11 col-sm-8 col-md-6 col-lg-5'>
          <div className='position-relative'>
            <input
              type="text"
              className='form-control pe-5 shadow-sm'
              placeholder='Search By Technologies'
            />
            <i
              className="fa-solid fa-magnifying-glass position-absolute top-50 end-0 translate-middle-y me-3 text-warning"
              style={{ pointerEvents: 'none' }}
            ></i>
          </div>
        </div>
      </div>

      <div className='row g-4'>
        <div className='col-sm-12 col-md-6 col-lg-4'>
          <ProjectCard />
        </div>
      </div>
    </div>
  )
}

export default Project
