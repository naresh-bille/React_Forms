import {useRef} from 'react';



function UncontrolledForms(){
const inputref=useRef();
     const handle=()=>{
            alert(`hello my name is:  ${inputref.current.value} `)
        }


    return(

       
        <form>
            <h2>Uncontrolled forms..</h2> <br /><br />
<label>enter your  name  : </label>
            <input type='text' ref={inputref}></input> <br /><br />
<button onClick={handle}>Click here </button>


        </form>
    )
}
export default UncontrolledForms;