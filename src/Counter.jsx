import React from 'react'
import { useState } from 'react';

const Counter = () => {
    let [count,setCount]=useState(0);
    console.log(count);
  return (
    <div>
      <h1 className=''>Count is {count}</h1>
      <button onClick={()=>{
        setCount((prev)=>prev+1);
      }}>
      +
      </button>
    </div>
  )
}

export default Counter
