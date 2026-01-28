import {Link} from 'react-router-dom'
function Header(){
    return(
        <nav style={{padding:"10px",borderBottom:"1px solid #ccc"}}>
            <Link to="/" >Home</Link>
        </nav>
        
    )
}
export default Header;