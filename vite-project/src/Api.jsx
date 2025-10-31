import axios from 'axios'
import {useEffect, useState}from 'react'
 function Api(){
    const[frm,setfrm]=useState([])
    const[shw,setshw]=useState([])
    const[edit,setedit]=useState([])
    function datainsert(e){
        const{name,value}=e.target
        setfrm({...frm,[name]:value})
    }
    function datasubmit(e){
        axios.post('http://localhost:3000/Practice',frm)
        .then(alert('data insert successfyully!!!'))

    }

    useEffect((e)=>{
        axios.get('http://localhost:3000/Practice')
        .then(res=>{
            setshw(res.data)
        })
    })

    function del(id){
        axios.delete(`http://localhost:3000/Practice/${id}`)
        .then(alert('data delete !!!!'))
    }

    function editdata(e){
        const{name,value}=e.target
        setedit({...edit,[name]:value})
    }

    function finalsubmit(e){
        axios.put(`http://localhost:3000/Practice/${edit.id}`,edit)
        .then(alert("data updeted succcesssfull !!!!"))
    }


    return(<>
    <h1>welcome to show data</h1>
    <form onSubmit={datasubmit} >
        Name: <input type="text" name="name" onChange={datainsert}/>
        Age: <input type="number" name="age" onChange={datainsert}/>
        City: <input type="text" name="city" onChange={datainsert}/>
        Contact: <input type="number" name="contact" onChange={datainsert}/>
        <input type="submit" />
    </form>

<table border="2px">
    <tr>
        <th>NAME</th>
        <th>AGE</th>
        <th>CITY</th>
        <th>CONTACT</th>
        <th>DELETE</th>
        <th>EDIT</th>
    </tr>

    {
        shw.map((key)=>{
            return(<>
            <tr>
                <td>{key.name}</td>
                <td>{key.age}</td>
                <td>{key.city}</td>
                <td>{key.contact}</td>
                <td><button onClick={()=>del(key.id)}>DELETE</button></td>
                <td><button onClick={()=>setedit(key)}>Edit</button></td>
            </tr>
            </>)
        })
    }
</table>


<h1>edit form</h1>
<form onSubmit={finalsubmit}>
    Name: <input type="text" name='name' value={edit.name} onChange={editdata} />
    Age: <input type="number" name='age' value={edit.age} onChange={editdata} />
    City: <input type="text" name='city' value={edit.city} onChange={editdata} />
    Contact: <input type="nubmer"  name='contact' value={edit.contact} onChange={editdata}/>

    <input type="submit"  />
</form>
    </>)
}
export default Api