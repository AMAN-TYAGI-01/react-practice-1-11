import { useState } from "react"

function Psw(){
    const[psw,setpsw]=useState('**')

    function psw1(){
        const store=Math.random().toString(36).slice(2,7)
        setpsw(store)
    }
    return(<>
    <h1>{psw}</h1>
    <button onClick={psw1}>psw</button>

    
    </>)
}
export default Psw