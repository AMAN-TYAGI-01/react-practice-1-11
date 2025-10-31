import { useState } from "react"

function Bg(){
    const[bgchange,setbgchange]=useState('')

    return (<>
    
    <h1>welcome to bg page</h1>
<div style={{width:"200px",height:"200px", background:bgchange}}>
    <button onClick={()=>setbgchange('red')}>red</button>
    <button onClick={()=>setbgchange('green')}>green</button>
    <button onClick={()=>setbgchange('black')}>black</button>
<button onClick={()=>setbgchange(bgchange=='aqua'?'blue':'aqua')}>togglecolor</button>
</div>

    </>)
}
export default Bg