import React, { useCallback, useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Loader from './utils/Loader';
import Tooltip from './utils/Tooltip';

const Tasks = () => {

  const authState = useSelector(state => state.authReducer);
  const [tasks, setTasks] = useState([]);
  const [fetchData, { loading }] = useFetch();

  const fetchTasks = useCallback(() => {
    const config = { url: "/tasks", method: "get", headers: { Authorization: authState.token } };
    fetchData(config, { showSuccessToast: false }).then(data => setTasks(data.tasks));
  }, [authState.token, fetchData]);

  useEffect(() => {
    if (!authState.isLoggedIn) return;
    fetchTasks();
  }, [authState.isLoggedIn, fetchTasks]);


  const handleDelete = (id) => {
    const config = { url: `/tasks/${id}`, method: "delete", headers: { Authorization: authState.token } };
    fetchData(config).then(() => fetchTasks());
  }


  return (
    <>
      <div className="mx-auto w-full max-w-7xl py-6 px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center mb-6">
          {tasks.length !== 0 && <h2 className='text-2xl font-bold text-gray-800'>Your Projects <span className="bg-blue-100 text-blue-800 text-sm font-medium ml-2 px-2.5 py-0.5 rounded-full">{tasks.length}</span></h2>}
          {tasks.length !== 0 && (
            <Link to="/tasks/add" className="hidden sm:inline-flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-4 py-2 transition-all shadow-sm">
              <i className="fa-solid fa-plus text-xs"></i> New 
            </Link>
          )}
        </div>
        {loading ? (
          <div className="flex justify-center items-center h-48"><Loader /></div>
        ) : (
          <div>
            {tasks.length === 0 ? (

              <div className='w-full max-w-md mx-auto my-12 bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center gap-6'>
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 mb-2">
                  <i className="fa-solid fa-folder-open text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No projects yet</h3>
                  <p className="text-gray-500">Get started by creating your first project to manage your tasks effectively.</p>
                </div>
                <Link to="/tasks/add" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold rounded-xl px-6 py-3 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 w-full flex items-center justify-center gap-2"><i className="fa-solid fa-plus"></i> Create Project </Link>
              </div>

            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map((task, index) => (
                  <div key={task._id} className='group bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden'>
                      <div className="flex items-center justify-between mb-4 mt-2">
                        <div className="flex-1 mr-4">
                          <h3 className='font-bold text-gray-900 text-lg sm:text-xl leading-tight line-clamp-2'>{task.title || `Project ${index + 1}`}</h3>
                        </div>

                        <div className="flex items-center gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-white px-2 py-1 rounded-lg border border-gray-100 shadow-sm shrink-0">
                          <Tooltip text={"Edit"} position={"top"}>
                            <Link to={`/tasks/${task._id}`} className='w-8 h-8 flex items-center justify-center rounded-md text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors'>
                              <i className="fa-solid fa-pen text-sm"></i>
                            </Link>
                          </Tooltip>

                          <Tooltip text={"Delete"} position={"top"}>
                            <button className='w-8 h-8 flex items-center justify-center rounded-md text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors' onClick={() => handleDelete(task._id)}>
                              <i className="fa-solid fa-trash text-sm"></i>
                            </button>
                          </Tooltip>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          task.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          task.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          task.status === 'Review' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {task.status || 'To Do'}
                        </span>
                        
                        <span className="text-xs font-bold text-gray-500">
                          {task.progress || 0}% Done
                        </span>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                        <div 
                          className={`h-2 rounded-full transition-all duration-1000 ${
                            task.progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                          }`} 
                          style={{ width: `${task.progress || 0}%` }}
                        ></div>
                      </div>
                      
                      <div className='text-gray-600 text-sm leading-relaxed flex-grow bg-gray-50/50 p-4 rounded-xl border border-gray-50 h-32 overflow-y-auto mb-2 custom-scrollbar'>
                        <div className="whitespace-pre-wrap">{task.description}</div>
                      </div>
                      
                      <div className="text-right mt-auto pt-2 border-t border-gray-50 text-xs text-gray-400 font-medium">
                         Updated: {new Date(task.updatedAt || Date.now()).toLocaleDateString()}
                      </div>
                    </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )

}

export default Tasks