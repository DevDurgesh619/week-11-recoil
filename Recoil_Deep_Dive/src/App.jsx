import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { RecoilRoot, useRecoilState, useRecoilValue } from 'recoil'
import {  notifications, totalNotificationSelector, } from './atoms'
import axios from "axios"; // ✅ Correct

function App() {

  return ( <RecoilRoot>
    <Main/>
  </RecoilRoot>
    
  )
}
function  Main(){
  const [networkCount,setnetworkCount]= useRecoilState(notifications);
  const totalNotifCount = useRecoilValue(totalNotificationSelector);
  //NOT the right way to do ascyncronas querry
 /* useEffect(()=>{
    axios.get("https://sum-server.100xdevs.com/notifications")
    .then((res)=>{
      setnetworkCount(res.data)
    })
  },[])*/
  return (
    <>
      <button>Home</button>

      <button>My Network ({networkCount.network>=100 ? "99+" : networkCount.network})</button>
      <button>Jobs({networkCount.jobs})</button>
      <button>Messaging ({networkCount.messaging})</button>
      <button>Notifications({networkCount.notifications})</button>

      <button>ME({totalNotifCount})</button>
    
    </>
  )
}
<script src="https://cdn.jsdelivr.net/npm/axios@1.6.7/dist/axios.min.js"></script>

export default App
