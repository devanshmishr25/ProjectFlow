import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import validateManyFields from '../validations';
import Input from './utils/Input';
import Loader from './utils/Loader';

const SignupForm = () => {

  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [fetchData, { loading }] = useFetch();
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    });
  }

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validateManyFields("signup", formData);
    setFormErrors({});
    if (errors.length > 0) {
      setFormErrors(errors.reduce((total, ob) => ({ ...total, [ob.field]: ob.err }), {}));
      return;
    }

    const config = { url: "/auth/signup", method: "post", data: formData };
    fetchData(config).then(() => {
      navigate("/login");
    });

  }

  const fieldError = (field) => (
    <p className={`mt-1 text-pink-600 text-sm ${formErrors[field] ? "block" : "hidden"}`}>
      <i className='mr-2 fa-solid fa-circle-exclamation'></i>
      {formErrors[field]}
    </p>
  )

  return (
    <>
      <div className="flex items-center justify-center min-h-[80vh] px-4 py-12 bg-gray-50/50">
        <form className='w-full max-w-md bg-white p-8 md:p-10 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl relative overflow-hidden'>
          {/* Decorative background blurs inside form */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-blue-50 blur-2xl z-0"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 rounded-full bg-indigo-50 blur-2xl z-0"></div>

          <div className="relative z-10">
            {loading ? (
              <div className="flex justify-center items-center h-48"><Loader /></div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 mb-4">
                    <i className="fa-solid fa-user-plus text-2xl"></i>
                  </div>
                  <h2 className='text-3xl font-extrabold text-gray-900 tracking-tight'>Create Account</h2>
                  <p className="text-gray-500 mt-2 text-sm">Sign up to get started with your projects.</p>
                </div>

                <div className="mb-5">
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2 after:content-['*'] after:ml-0.5 after:text-red-500">Full Name</label>
                  <Input type="text" name="name" id="name" value={formData.name} placeholder="John Doe" onChange={handleChange} />
                  {fieldError("name")}
                </div>

                <div className="mb-5">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2 after:content-['*'] after:ml-0.5 after:text-red-500">Email Address</label>
                  <Input type="text" name="email" id="email" value={formData.email} placeholder="youremail@domain.com" onChange={handleChange} />
                  {fieldError("email")}
                </div>

                <div className="mb-8">
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2 after:content-['*'] after:ml-0.5 after:text-red-500">Password</label>
                  <Input type="password" name="password" id="password" value={formData.password} placeholder="••••••••" onChange={handleChange} />
                  {fieldError("password")}
                </div>

                <button 
                  className='w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-700 text-white px-4 py-3 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5' 
                  onClick={handleSubmit}
                >
                  Sign Up
                </button>

                <div className='mt-8 pt-6 border-t border-gray-100 text-center'>
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/login" className='font-semibold text-indigo-600 hover:text-indigo-500 transition-colors'>
                      Sign in
                    </Link>
                  </p>
                </div>
              </>
            )}
          </div>
        </form>
      </div>
    </>
  )
}

export default SignupForm