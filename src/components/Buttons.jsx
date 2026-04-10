import React from 'react'

export default function Buttons(data) {
const {children,fun} = data
  return (
    <>
    <button className='btn btn-success m-2' onClick={fun} >{children}</button>
    </>
  )
}
