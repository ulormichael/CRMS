import './Navbar.css';

const Navbar = () => {
  return (
    <div className='nav'>
        <div className="nav-logo">CRM</div>
        <ul className="nav-menu">
            <li>Home</li>
            <li>Dashboard</li>
            <li>Blog</li>
            <li>Leads</li>
            <li>Customers</li>
            <li>About</li>
            <li className='nav-contact'>Contact</li>
        </ul>
    </div>
  )
};

export default Navbar;
