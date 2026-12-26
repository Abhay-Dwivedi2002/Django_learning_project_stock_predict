import React from 'react'
import Button from './Button'

const Main = () => {
  return (
    <>
        <div className='container'>
            <div className='p-5 text-center bg-light-dark rounded'>
                <h1 className='text-light'>Stock Prediction portal</h1>
                <p className='text-light'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum debitis, adipisci culpa quibusdam recusandae nobis corporis, quod a, corrupti excepturi blanditiis pariatur enim aperiam distinctio.</p>
                <Button text='Login' class='btn-info' />
            </div>
        </div>
    </>
  )
}

export default Main
