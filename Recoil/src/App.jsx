
import { useState,memo, useEffect } from "react"
import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";
import { counterAtom, evenSelector } from "./store/atom/counter";
import './App.css'
/*  using recoil
function App(){

  return <>
    <RecoilRoot>
      <Counter />
    </RecoilRoot>
  </>
}
function Counter(){
  
 
  return <div>
    
    <CurrentCount/>
    <Increase/>
    <Decrease/>

  </div>
}
  function CurrentCount(){
    const count = useRecoilValue(counterAtom);
    return <div>
      {count}
    </div>
  }
 function Increase(){
    const setCount = useSetRecoilState(counterAtom);

    function increase(){
        setCount((c)=>c+1);
    }
    return <div>
      <button onClick={increase}>IncreaseValue</button>
    </div>
  }
 function Decrease(){
  const setCount = useSetRecoilState(counterAtom);
    function decrease(){
        setCount((c)=>c-1);
    }
    return <div>
      <button onClick={decrease}>DecreaseValue</button>
    </div>
  }
    */
 /*   use of memo to render component which has the props ,component which dont use dont get re-render  
   function App(){
    const [count,setCount]=useState(1);
    useEffect(()=>{
      setInterval(()=>{
        setCount((c)=>c+1)
      },3000)
    },[]);
    
  return <>
   
      <Counter />
    
  </>
}

function Counter(){
  
 
  return <div>
    
    <MemoizedCurrentCount/>
    <MemoizedIncrease/>
    <MemoizedDecrease/>

  </div>
}
const MemoizedCurrentCount =memo( CurrentCount)
  function CurrentCount(){
    
    return <div>
      1
    </div>
  }
const MemoizedIncrease =memo( Increase)
 function Increase(){
    
    return <div>
      <button >IncreaseValue</button>
    </div>
  }
const MemoizedDecrease =memo( Decrease)

 function Decrease(){
  
    return <div>
      <button >DecreaseValue</button>
    </div>
  }    */
function App(){

  return <div>
    <RecoilRoot>
      <Button/>
      <Counter/>
      <IsEven/>
    </RecoilRoot>
    
  </div>
}
function Button(){
  const setCount = useSetRecoilState(counterAtom)
  function increase(){
    setCount((c)=>c+2);
  }
  function decrease(){
    setCount((c)=>c-1);
  }
  return <div>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>
  </div>
}
function Counter(){
  const count = useRecoilValue(counterAtom);
  return <div>
    {count}
  </div>
}
function IsEven(){
  const even = useRecoilValue(evenSelector);
  return <div>
    {even ? "Even" : "Odd"}
  </div>
}

export default App
