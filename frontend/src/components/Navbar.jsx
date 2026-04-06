import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { logout } from '../redux/actions/authActions';

const Navbar = () => {

  const authState = useSelector(state => state.authReducer);
  const dispatch = useDispatch();
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  }

  const handleLogoutClick = () => {
    dispatch(logout());
  }

  return (
    <>
      <header className='flex justify-between sticky top-0 z-50 p-4 md:px-8 bg-white/70 backdrop-blur-md shadow-sm border-b border-gray-200/50 items-center transition-all duration-300'>
        <h2 className='cursor-pointer text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 tracking-tight transition-all duration-500'>
          <Link to="/">ProjectFlow</Link>
        </h2>
        <ul className='hidden md:flex gap-6 items-center font-medium'>
          {authState.isLoggedIn ? (
            <>
              <li>
                <Link to='/tasks/add' className='flex flex-row items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white hover:from-indigo-600 hover:to-blue-700 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 rounded-full px-5 py-2.5 text-sm'>
                  <i className="fa-solid fa-plus"></i> Add Project
                </Link>
              </li>
              <li className='py-2 px-4 cursor-pointer text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 rounded-full text-sm font-semibold tracking-wide' onClick={handleLogoutClick}>Logout</li>
            </>
          ) : (
            <li className='py-2 px-4 cursor-pointer text-indigo-600 hover:bg-indigo-50 hover:shadow-sm transition-all duration-300 rounded-full text-sm font-semibold'><Link to="/login">Login</Link></li>
          )}
        </ul>
        <span className='md:hidden cursor-pointer text-gray-600 hover:text-indigo-600 transition-colors text-2xl' onClick={toggleNavbar}><i className="fa-solid fa-bars"></i></span>

        {/* Navbar displayed as sidebar on smaller screens */}
        <div className={`fixed z-50 md:hidden right-0 top-0 bottom-0 transition-transform duration-300 ease-in-out ${(isNavbarOpen === true) ? 'translate-x-0' : 'translate-x-full'} bg-white/90 backdrop-blur-xl shadow-2xl w-[80vw] sm:w-[60vw] h-screen border-l border-white/20`}>
          <div className='flex p-6 border-b border-gray-100'>
            <h2 className='text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600'>ProjectFlow</h2>
            <span className='ml-auto cursor-pointer text-gray-500 hover:text-red-500 text-2xl transition-colors' onClick={toggleNavbar}><i className="fa-solid fa-xmark"></i></span>
          </div>
          <ul className='flex flex-col gap-3 p-6 font-medium text-left'>
            {authState.isLoggedIn ? (
              <>
                <li>
                  <Link to='/tasks/add' onClick={toggleNavbar} className='flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-xl shadow-md p-3 hover:opacity-90 transition-opacity'> <i className="fa-solid fa-plus"></i> Add Project </Link>
                </li>
                <li className='p-3 cursor-pointer text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors rounded-xl font-semibold' onClick={() => { handleLogoutClick(); toggleNavbar(); }}>Logout</li>
              </>
            ) : (
              <li className='p-3 cursor-pointer text-indigo-600 bg-indigo-50/50 hover:bg-indigo-100 transition-colors rounded-xl font-semibold text-center'><Link to="/login" onClick={toggleNavbar} className='block w-full'>Login</Link></li>
            )}
          </ul>
        </div>
        
        {/* Mobile backdrop */}
        {isNavbarOpen && (
          <div className='fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden' onClick={toggleNavbar}></div>
        )}
      </header>
    </>
  )
}

export default Navbar