import React from 'react';

export function Controlled_Forms() {

const [name,setName]=React.useState("")

const handleclick=(e)=>{
    alert(`hello good evening : ${name}`)

}
    return(
        <form onSubmit={handleclick}>
            <h2>Controlled forms..</h2> <br /><br />
            <label>enter your name : </label>
<input type="text" value={name} onChange={(e)=>setName(e.target.value)}></input>
<br /><br />
<button type="submit" >Submit</button>
        </form>

    )
}