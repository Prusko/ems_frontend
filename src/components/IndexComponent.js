import React from 'react'
import { useNavigate } from 'react-router-dom'

const IndexComponent = () => {
  const navigator = useNavigate();

  return (
    // A vh-100 biztosítja, hogy a teljes képernyőmagasságot (100vh) belássa a konténer a függőleges igazításhoz
    <div className='container d-flex align-items-center justify-content-center' style={{ minHeight: '80vh' }}>
      <div className='card p-5 shadow-lg text-center' style={{ maxWidth: '500px', borderRadius: '15px' }}>
        <div className='card-body'>
          <h1 className='mb-3 display-4 fw-bold text-primary'>Employee System</h1>
          <p className='text-muted mb-4'>
            Welcome to the internal management portal. Click below to view, add, update, or delete employee records.
          </p>
          <button 
            className='btn btn-info btn-lg text-white w-100 shadow-sm' 
            onClick={() => navigator('/employees')}
          >
            Manage Employees
          </button>
        </div>
      </div>
    </div>
  )
}

export default IndexComponent