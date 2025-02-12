import { Link, Outlet } from "react-router"

const Root = () => {
    return (
        <div>
            <header>
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="blog-page">Blog</Link>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Root;