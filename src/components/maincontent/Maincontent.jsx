import React from 'react'
import Overview from '../Overview/Overview'
import { Route, Routes } from 'react-router-dom'
import Users from '../users/Users'
import Githubfinder from '../githubfinder/Githubfinder'

const Maincontent = () => {
  return (
<div className="p-8">
     <Routes>
        <Route path="/" element={<Overview/>}/>
        <Route path="/users" element={<Users/>}/>
        <Route path="/githubfinder" element={<Githubfinder/>}/>
     </Routes>
    </div>
  )
}

export default Maincontent
