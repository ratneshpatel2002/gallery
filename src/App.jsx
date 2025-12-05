import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userdata, setuserData] = useState([]);
  const [index, setIndex] = useState(1)

const getData = async ()=>{
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
   setuserData(response.data)
   console.log(response.data)
}

 useEffect(function(){
   getData()
 },[index])
 

let printUserData =<h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>loading...</h3>
if(userdata.length>0){
  printUserData = userdata.map(function(elem,idx){

    return <div key={idx}>
      <a href={elem.url}>
        <div className='h-40 w-44 overflow-hidden rounded-xl'>
      <img className='h-full w-full object-cover bg-white' src={elem.download_url} alt="" />
    </div>
    <h2 className='font-bold text-lg'>{elem.author}</h2>
      </a>
    </div>
  })
}

  return (
    <div className='bg-black  h-screen p-5 text-white'>
      <h1 className='fixed'>{index}</h1>
        <div className=' p-2 ml-16 flex h-[90%] flex-wrap gap-4'>
          {printUserData}
        </div>
        <div className='flex  justify-center items-center p-4 gap-6'>
          <button onClick={()=>{
            if(index>1){
              setIndex(index-1)
              setuserData([])
            }
          }} 
          className='bg-amber-300 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95 '>
            Prev
            </button>
          <button onClick={()=>{
            setuserData([])
            setIndex(index+1)
          }}
          className='bg-amber-300 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95'>
            Next
            </button>
        </div>
    </div>
  )
}

export default App