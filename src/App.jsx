import React, { useState } from 'react'
import { CircleX } from 'lucide-react'



const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`form submitted,title: ${title}, details: ${details}`);
    const newTask = [...task]
    newTask.push({ title: title, details: details })
    setTask(newTask)
    console.log(newTask)
    setTitle("")
    setDetails("")
  }

  const handleDelete = (idx) =>{
    console.log("notes deleted")
    const newTask = [...task]
    console.log(newTask[idx])
    newTask.splice(idx,1);
    setTask(newTask)
  }

  return (
    <div className="bg-[#0F172A] min-h-screen w-full pt-5">
      <div className="container md:w-[60%] min-h-screen md:mt-5 mx-auto bg-[#1E293B] rounded-lg ">

        {/* form to filled by the user for their notes */}
        <form action=""
          onSubmit={handleSubmit}
          className='flex flex-col p-5 pt-20 gap-3'>

          <input  type="text"
            placeholder='Enter heading...'
            className='w-[60%] m-auto p-2 rounded-xl border-1 border-gray-900 text-[#F8FAFC]   placeholder-[#F8FAFC] placeholder-italic placeholder:text-sm focus:outline-none focus:border-blue-500'
            onChange={(e) => {
              setTitle(e.target.value)
            }}
            value={title}
          />

          <textarea name=""
            placeholder='Enter details...'
            className='w-[60%] md:h-[150px] m-auto p-2 rounded-xl border-1 border-gray-900  placeholder-[#F8FAFC] placeholder-italic placeholder:text-sm focus:outline-none focus:border-blue-500 text-[#F8FAFC] '
            onChange={(e) => {
              setDetails(e.target.value)
            }}
            value={details}
          />

          <button type='submit'
            className='p-2 md:w-[200px] mx-auto rounded-xl bg-[#6366F1]  text-[#F8FAFC] hover:bg-[#A78BFA] hover:cursor-pointer'
          >Add Note</button>
        </form>

        {/* below is you notes are shown */}
        <h1 className='text-xl text-white mx-15 mb-5'>Notes</h1>

        <div className="notes-Container mx-15 flex gap-5 flex-wrap ">
          {task.map(function (elem, idx) {
            return (
              <div key={idx} className='content w-[300px] bg-[#DABBFA] px-5 py-3 rounded-3xl mx-auto relative'>
                <button
                  className="absolute top-2 right-3 text-red-400 hover:text-red-700 transition cursor-pointer"
                  onClick={() =>{
                    handleDelete(idx)
                  }}
                >
                  <CircleX />
                </button>


                <h3 className='text-xl font-semibold mb-2 flex justify-center'>{elem.title}</h3>
                <p className='text-lg flex justify-center'>{elem.details}</p>


              </div>
            );
          })}

        </div>

      </div>
    </div>
  )
}

export default App
