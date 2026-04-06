import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Textarea } from '../components/utils/Input';
import Input from '../components/utils/Input';
import Loader from '../components/utils/Loader';
import useFetch from '../hooks/useFetch';
import MainLayout from '../layouts/MainLayout';
import validateManyFields from '../validations';

const Task = () => {

  const authState = useSelector(state => state.authReducer);
  const navigate = useNavigate();
  const [fetchData, { loading }] = useFetch();
  const { taskId } = useParams();

  const mode = taskId === undefined ? "add" : "update";
  const [task, setTask] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "To Do",
    progress: 0
  });
  const [formErrors, setFormErrors] = useState({});


  useEffect(() => {
    document.title = mode === "add" ? "Add project" : "Update project";
  }, [mode]);


  useEffect(() => {
    if (mode === "update") {
      const config = { url: `/tasks/${taskId}`, method: "get", headers: { Authorization: authState.token } };
      fetchData(config, { showSuccessToast: false }).then((data) => {
        setTask(data.task);
        setFormData({ 
          title: data.task.title || "",
          description: data.task.description || "",
          status: data.task.status || "To Do",
          progress: data.task.progress || 0
        });
      });
    }
  }, [mode, authState, taskId, fetchData]);



  const handleChange = e => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    });
  }

  const handleReset = e => {
    e.preventDefault();
    setFormData({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "To Do",
      progress: task.progress || 0
    });
  }

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validateManyFields("task", formData);
    setFormErrors({});

    if (errors.length > 0) {
      setFormErrors(errors.reduce((total, ob) => ({ ...total, [ob.field]: ob.err }), {}));
      return;
    }

    if (mode === "add") {
      const config = { url: "/tasks", method: "post", data: formData, headers: { Authorization: authState.token } };
      fetchData(config).then(() => {
        navigate("/");
      });
    }
    else {
      const config = { url: `/tasks/${taskId}`, method: "put", data: formData, headers: { Authorization: authState.token } };
      fetchData(config).then(() => {
        navigate("/");
      });
    }
  }


  const fieldError = (field) => (
    <p className={`mt-1 text-pink-600 text-sm ${formErrors[field] ? "block" : "hidden"}`}>
      <i className='mr-2 fa-solid fa-circle-exclamation'></i>
      {formErrors[field]}
    </p>
  )

  return (
    <>
      <MainLayout>
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
          <form className='w-full max-w-2xl bg-white p-8 md:p-12 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl relative overflow-hidden'>
            {/* Decorative background blurs inside form */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-blue-50 blur-2xl z-0"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 rounded-full bg-indigo-50 blur-2xl z-0"></div>

            <div className="relative z-10">
              {loading ? (
                <div className="flex justify-center items-center h-40"><Loader /></div>
              ) : (
                <>
                  <div className="text-center mb-10">
                    <h2 className='text-3xl font-extrabold text-gray-900 tracking-tight mb-2'>
                      {mode === "add" ? "Create New Project" : "Edit Project"}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      {mode === "add" ? "Fill out the details below to start a new workflow." : "Update your project information."}
                    </p>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">Project Name</label>
                    <Input 
                      type="text" 
                      name="title" 
                      id="title" 
                      value={formData.title} 
                      placeholder="E.g., Website Redesign" 
                      onChange={handleChange} 
                    />
                    {fieldError("title")}
                  </div>

                  <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                      <select 
                        name="status" 
                        id="status" 
                        value={formData.status} 
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all text-gray-800 bg-gray-50/50 hover:bg-white outline-none"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Review">Review</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="progress" className="block text-sm font-semibold text-gray-700 mb-2">Progress ({formData.progress}%)</label>
                      <input 
                        type="range" 
                        name="progress" 
                        id="progress" 
                        min="0" 
                        max="100" 
                        value={formData.progress} 
                        onChange={handleChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-3"
                      />
                    </div>
                  </div>

                  <div className="mb-8">
                    <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">Project Description</label>
                    <Textarea 
                      type="description" 
                      name="description" 
                      id="description" 
                      value={formData.description} 
                      placeholder="What are you working on? Write here..." 
                      onChange={handleChange} 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all text-gray-800 placeholder-gray-400 bg-gray-50/50 hover:bg-white min-h-[150px]"
                    />
                    {fieldError("description")}
                  </div>

                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-100">
                    <button 
                      className='flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-700 text-white px-6 py-3 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 whitespace-nowrap' 
                      onClick={handleSubmit}
                    >
                      {mode === "add" ? "Create Project" : "Save Changes"}
                    </button>
                    <button 
                      className='flex-1 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 px-6 py-3 font-semibold rounded-xl shadow-sm transition-all whitespace-nowrap' 
                      onClick={(e) => { e.preventDefault(); navigate("/"); }}
                    >
                      Cancel
                    </button>
                    {mode === "update" && (
                      <button 
                        className='px-6 py-3 bg-gray-100 text-gray-600 hover:bg-gray-200 font-semibold rounded-xl transition-all whitespace-nowrap' 
                        onClick={handleReset}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </form>
        </div>
      </MainLayout>
    </>
  )
}

export default Task