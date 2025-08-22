import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useFetch, usePostTItle } from '../CustomHooks/useFetch'
import { usePrev } from '../CustomHooks/usePrev'
import { useDebounce } from '../CustomHooks/useDebounce'
/*   //custom hook
function useCounter(){
  const [count,setCount]= useState(0);
  function Increase(){
    setCount(c=>c+1);
  }
  return {
    count:count,
    Increase:Increase
  }
}   
function App() {
const {count,Increase}=useCounter();

  return (
    <div>
      <button onClick={Increase} >Increase {count}</button>
    </div>
  )
}  */
/*    // playing with useFetch Hook 
function App() {
  const [currentPost,setcurrentPost]=useState(1);
  const {finalData,loading} =useFetch("https://jsonplaceholder.typicode.com/todos/" + currentPost);
  //react swr ,tanstack query library provides you
  if (loading) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      }}
    >
      <h3>Loading....</h3>
    </div>
  );
  }

  
  return (
    <div>
      <button onClick={()=>setcurrentPost(1)} >Post1</button>
      <button onClick={()=>setcurrentPost(2)} >Post2</button>
      <button onClick={()=>setcurrentPost(3)} >Post3</button>
      {JSON.stringify(finalData)}
    </div>
  )
}               */
/*
// usePrev
function App(){
  const [state,setState]= useState(1)
  const Prev = usePrev(state);
  return(
    <div>
      <h1> counter {state}</h1>
      <button onClick={()=>{setState((c)=>c+1)}}>Increase</button>
      <h2> previous value : {Prev}</h2>
      
    </div>
  )

}   */
function App(){
  const debounceFn = useDebounce(sendDataToBackend)
  function sendDataToBackend(){
    fetch("amazone.com/search/")
  }
  return(
    <>
      <input type='text' onChange={debounceFn}></input>
    </>
  )
}
export default App

