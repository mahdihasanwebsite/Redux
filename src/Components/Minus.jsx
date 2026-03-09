import React from 'react'
import { useDispatch } from 'react-redux'
import { minus } from '../Counter/CounterSlice'

const Minus = () => {

    let dispatch = useDispatch()

  return (
    <>
    <button onClick={()=> dispatch(minus(3))}>-</button>
    </>
  )
}

export default Minus