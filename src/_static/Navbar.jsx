import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="fixed w-full h-20 bg-main-color content-center text-xl font-base">
            <ul className="flex gap-5 justify-center text-font-color text-md">
                <li><Link to="/root" className="transition delay-100 hover:text-blue-500">root</Link></li>
                <li><Link to="/" className="transition delay-100 hover:text-blue-500">about</Link></li>
                <li><Link to="/dev" className="transition delay-100 hover:text-blue-500">dev</Link></li>
                <li><Link to="/github" className="transition delay-100 hover:text-blue-500">github</Link></li>
                <li><Link to="/collection" className="transition delay-100 hover:text-blue-500">collection</Link></li>
                {/* <li><Link to="/tmp" className="transition delay-100 hover:text-blue-500">tmp</Link></li> */}
            </ul>
        </nav>
    )
}

export default Navbar;