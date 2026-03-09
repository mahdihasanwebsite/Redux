import React from 'react'
import { useDispatch } from 'react-redux'
import { plus } from '../Counter/CounterSlice'

const Pluas = () => {

  let dispatch = useDispatch()

  let handleClick = ()=> {
    dispatch(plus(3))
  }

  return (
   <>
   {/* <button onClick={()=> dispatch(plus())}>+</button> */}
   <button onClick={handleClick}>+</button>
   </>
  )
}

export default Pluas