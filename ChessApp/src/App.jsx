

import './App.css'
import HomePage from './Home/HomePage'
import { Routes,Route } from "react-router-dom"
import BoardPage from './ChessBoard/BoardPage'
import ProfilePage from './Profile/ProfilePage'
import { connectws } from './Hooks/ws'
import BlockApp from './BlockApp'
import { useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import "animate.css"
import { useAuth } from './context/AuthContext'

function App() {

  const socket=useRef(null);
  let [ attackDetails, setAttackDetails ]=useState(null);
  let [mate, setMate]=useState([]);
  let [moveValidate, setMoveValidate]=useState([]);
  const [currBoardState, setCurrBoardState]=useState([]);
  const [blockApp, setBlockApp]=useState(false);
  const {loading}=useAuth();

  const AppInfo={
    socket,
    attackDetails,
    setAttackDetails,
    mate,
    moveValidate,
    currBoardState,
    setCurrBoardState,
    blockApp,
    setBlockApp,
  }

  useEffect(()=>{
    if(loading)setBlockApp(true);
    else setBlockApp(false);
  },[loading]);


  useEffect(()=>{
    socket.current=connectws();

    socket.current.on("connect",()=>{
      socket.current.on("attacks",(attack_map)=>{
          setAttackDetails(attack_map);
      })
    })

    socket.current.on("checkMate",({ msg })=>{
      setMate(msg);
    })

    socket.current.on("validation",(isValid)=>{
      setMoveValidate(isValid);
    })

    socket.current.on("match:found",({ opponentId, myId })=>{
      const ids=[opponentId,myId];
      const roomId=ids.sort().join('_');
      socket.current.emit("create:room",{ roomId });
    })

    socket.current.on("room:joined",({ roomId })=>{
      console.log("Room Joined");
    })

    // socket.current.on("set-board-representation",({prevBoardState, moveCount})=>{
    //   console.log(prevBoardState);
    //   setCurrBoardState(prevBoardState);
    // })

  },[])

  return (
    <>
    <Routes>
      <Route path='/' element={ <><HomePage AppInfo={AppInfo} /><BlockApp AppInfo={AppInfo} /></> } />
      <Route path='/:id/play' element={ <><BoardPage AppInfo={AppInfo} /><BlockApp AppInfo={AppInfo} /></> } />
      <Route path='/profile' element={ <ProfilePage /> } />
    </Routes>
    </>
  )
}

export default App;
