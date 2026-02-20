import { Link } from "react-router-dom";
export default function Header() {
    return (
        <header>
            <p className="logo">Logo</p>
            <nav>
                <Link to={'/profile'} >Profile</Link>
            </nav>
        </header>
    )
}