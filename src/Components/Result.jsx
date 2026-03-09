import React from 'react'
import { useSelector } from 'react-redux'

const Result = () => {

    let Result = useSelector((state)=>state.counter.value)

  return (
    <>
    <h1>{Result}</h1>
    </>
  )
}

export default Result