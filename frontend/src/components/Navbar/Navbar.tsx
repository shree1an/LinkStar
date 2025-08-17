
import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/home">MyApp</Link>
        </div>

        <ul className="navbar-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/userProfile">Profile</Link></li> 
        </ul>
      </nav>
    </>
  );
}

export default Navbar;