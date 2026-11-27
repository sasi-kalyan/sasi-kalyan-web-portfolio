import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="fixed w-full h-20 bg-main-color content-center">
            <ul className="flex gap-5 justify-center text-white text-md">
                <li><Link to="/root" className="transition delay-100 hover:text-black">root</Link></li>
                <li><Link to="/" className="transition delay-100 hover:text-black">about</Link></li>
                <li><Link to="/projects" className="transition delay-100 hover:text-black">dev</Link></li>
                <li><Link to="/github" className="transition delay-100 hover:text-black">github</Link></li>
                <li><Link to="/collection" className="transition delay-100 hover:text-black">collection</Link></li>
                <li><Link to="/tmp" className="transition delay-100 hover:text-black">tmp</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar;