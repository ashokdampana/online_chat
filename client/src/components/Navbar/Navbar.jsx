import React from 'react'
import useAuthContext from '../../hooks/useAuthContext';

const Navbar = () => {
    const { user } = useAuthContext();

  return (
    <header>
        <h1>Chat App</h1>
        <nav>
            { user ? 
                <>
                    <Link to="/chat">Chat</Link>
                    <Link to="/logout">Logout</Link>
                </>
               : 
              <Link to="/login">Login</Link> 
            }
        </nav>
    </header>
  )
}

export default Navbar;
