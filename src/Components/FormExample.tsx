import  { useState } from 'react'

const FormExample = () => {
    const[userName,Newname]=useState();
    const[newUserDetails,setNewUserDetails]=useState();
     
    // const getUserName=(event) =>{
    //     Newname(event.target.value)
    // }

    // const userDetails=(e)=>{
    //     e.preventDefault()
    //     setNewUserDetails(userName);
    // }
  return (
    <section className="Formsection">
     <h2>{newUserDetails}</h2>
     <div className="Formdetails">
       {/* <form onSubmit={userDetails}>
        <input type="text" placeholder="enter your name" onChange={getUserName}/>
        <br/>
        <button className="submitBtn">submit</button>
        </form> */}
     </div>
    </section>
  )
}

export default FormExample
