import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';

function Profile() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className='shadow p-4'>
        <div className='d-flex mt-3'>
          <h5>MY PROFILE</h5>
          <div className='ms-auto'>
            <button className='btn btn-primary'
              onClick={() => setOpen(!open)}
            ><i class="fa-solid fa-angle-up"></i></button>
          </div>
        </div>
        {/* collapse  */}
        <Collapse in={open}>
          <div>
            <div className='d-flex justify-content-center align-items-center'>
              <label htmlFor="profileImg">
                <input type="file" id="profileImg"  style={{display:'none'}}/>
                <img 
                height={'180px'}
                width={'180px'}
                style={{borderRadius:'50%'}}
                src="https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg" alt="" />
              </label>
            </div>
            <div className='mt-3'>
              <input type="text" placeholder='GITHUB LINK' className='form-control' />
            </div>
            <div className='mt-3'>
              <input type="text" placeholder='LINKEDIN LINK' className='form-control' />
            </div>
            <div className='mt-3'>
              <button className='btn btn-primary w-100'>UPDATE PROFILE</button>
            </div>
          </div>
        </Collapse>
      </div>
    </>
  )
}

export default Profile
