import { Link } from "react-router-dom"
import { IoMdHome } from "react-icons/io";
import { TbArrowRoundaboutLeft } from "react-icons/tb";

function Navbar(){
    return (<>

    <li><IoMdHome /><Link to="/">Home</Link></li>
    <li><TbArrowRoundaboutLeft /><Link to="about/">About</Link></li>
    <li><Link to='contact/'>Contact</Link></li>
    <li><Link to='service/'>Service</Link></li>
    <li><Link to='event/'>Event</Link></li>
    <li><Link to='bg'>BG</Link></li>
    <li><Link to='Psw'>PSW</Link></li>
    <li><Link to="Api/">Api</Link></li>

    </>)
}
export default Navbar