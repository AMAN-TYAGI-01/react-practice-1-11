import { useState } from "react"

function Event(){
    const[change,setchange]=useState("aman")
    function clk(){
        setchange('anuj')
    }
    const[count,setcount]=useState(0)
    function inc(){
        setcount(count+1)
    }
    function dec(){
        if (count !=0)
        setcount(count-1)
        else{
            alert('not click')
        }
    }

    const[hide,sethide]=useState(true)
    const[unhide,setunhide]=useState(false)
    const[toggle,settoggle]=useState(false)

    const[shw,setshw]=useState(true)

    const[text,settext]=useState('aman')
    function changetext(){
        if(text=='aman'){
            settext('tyagi')
        }
        else{
            settext('aman')
        }
    }
    return(<>

    <h1>Welcome to event page</h1>
    <h1>NAME is Change {change}</h1>
    <button onClick={clk}>Click Now</button>

    <h1>{count}</h1>
    <button onClick={inc}>+</button>
    <button onClick={dec}>-</button>

    {hide? <h1>this is hide</h1>:""}
<button onClick={()=>sethide(false)}>hide</button>

{unhide? <h1>my name is aman</h1>:""}
<button onClick={()=>setunhide(true)}>unhide</button>

{toggle? <h1>this is a toggle text</h1>:""}
<button onClick={()=>settoggle(!toggle)}>toggle</button>

{shw? <h1>this is hide and show content</h1> :""}
{shw?<button onClick={()=>setshw(!shw)}>HIDE</button>:<button onClick={()=>setshw(!shw)}>SHOW</button>}


<h1>{text}</h1>
<button onClick={changetext}>toggletext</button>



    </>)
}
export default Event