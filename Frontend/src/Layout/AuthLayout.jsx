import React from 'react'

const AuthLayout = ({ children }) => {
  return (

    <>
    <div className='flex'>
    <div className='w-1/2 h-screen bg-[(--color-primary)] flex items-center justify-center text-white text-2xl font-bold '>
        Welcome to DevPulse! <br /> Please login or register to continue.
    </div>
    <div className='w-1/2 h-screen flex items-center justify-center'>
        {children}
    </div>
    </div>
    </>
  )
}

export default AuthLayout