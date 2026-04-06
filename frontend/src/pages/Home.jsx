import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Tasks from '../components/Tasks';
import MainLayout from '../layouts/MainLayout';

const Home = () => {

  const authState = useSelector(state => state.authReducer);
  const { isLoggedIn } = authState;

  useEffect(() => {
    document.title = authState.isLoggedIn ? `${authState.user.name}'s tasks` : "Project Manager";
  }, [authState]);



  return (
    <>
      <MainLayout>
        {!isLoggedIn ? (
          <div className='min-h-[80vh] flex flex-col justify-center items-center relative overflow-hidden bg-white'>
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
              <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50 animate-pulse"></div>
              <div className="absolute top-40 -left-20 w-72 h-72 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>
            </div>

            <div className="max-w-3xl text-center px-4 z-10">
              <h1 className='text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight'>
                Master Your Workflow with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ProjectFlow</span>
              </h1>
              <p className='text-xl text-gray-500 mb-10 max-w-2xl mx-auto'>
                The intuitive project management solution designed to keep your team organized, focused, and moving forward.
              </p>
              
              <Link to="/signup" className='inline-flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-700 text-white text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group'>
                <span>Get Started for Free</span>
                <i className="fa-solid fa-arrow-right transform group-hover:translate-x-1 transition-transform"></i>
              </Link>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[80vh] bg-gray-50/50">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-6 mb-8">
              <div>
                <h1 className='text-3xl font-bold text-gray-900'>Welcome back, {authState.user.name.split(' ')[0]}! 👋</h1>
                <p className="text-gray-500 mt-2">Here's what's happening with your projects today.</p>
              </div>
            </div>
            <Tasks />
          </div>
        )}
      </MainLayout>
    </>
  )
}

export default Home
