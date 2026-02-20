import { Link } from "react-router-dom"


export default function Dashboard() {
    return (
        <>
            <h1>This is Dahboard</h1>
            <Link to="/profile" >Profile</Link>
        </>
    )
}