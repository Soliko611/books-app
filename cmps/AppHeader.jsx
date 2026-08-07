import { UserMsg } from './UserMsg.jsx'

const { NavLink } = ReactRouterDOM

export function AppHeader({}) {

    return <header className="app-header full main-layout">
        <section className="header-container">
            <h1>Miss Books</h1>
                <nav>
					<NavLink to="/">Home</NavLink>
					<span> | </span>
					<NavLink to="/about">About</NavLink>
					<span> | </span>
					<NavLink to="/book">Books</NavLink>
                    <span> | </span>
                    <NavLink to="/add-google-book">Add Google Book</NavLink>
                </nav>
                <UserMsg />
        </section>
    </header>
}
