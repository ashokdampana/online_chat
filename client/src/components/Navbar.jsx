
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthContext } from '../contexts/AuthContext'

const Navbar = () => {
    const { user, logoutUser } = useAuthContext()
    console.log('user in navbar: ', user);

  return (
    <header style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
        <h2>Chats</h2>
        <nav style={{display: 'flex', justifyContent: 'space-around'}}>
            <Link to='/home'>Home</Link>
            <Link to='/chat'>Chat</Link>
            { user ?  
                <button onClick={() => logoutUser}>Logout</button>
              : <Link to='/register'>Register</Link>
            }
        </nav>
    </header>
  )
}

export default Navbar