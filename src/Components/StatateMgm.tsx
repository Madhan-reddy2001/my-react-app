import  { useEffect, useState } from 'react'

const StatateMgm = () => {

    const [State1, NewState]=useState("Hyderabad");

    useEffect(() =>{
          if(State1==="Hyderabad")
    {
        NewState("Ap");
    }
    else{
        NewState("TS");
    }

    },[State1])

  return (
    <div>
      <h1>{State1}</h1>
    </div>
  )
}

export default StatateMgm
