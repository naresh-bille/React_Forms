import { useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const inputref=useRef(null);


const handle=(e)=>{
  e.preventDefault();
  inputref.current.focus()
  // alert(`hello good evening : ${inputref.current.value} `)
}
  return (
    <>
    <form>
<input type="text" ref={inputref} placeholder='enter name'></input>
<br /><br />
<button type='submit' onClick={handle}>Submit</button>
    </form>


    </>
  )
}

export default App
