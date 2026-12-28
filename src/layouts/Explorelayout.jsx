import React from 'react'
import ExploreSideBar from '../components/ExploreSidebar'
import { Outlet } from 'react-router'


export default function Explorelayout () {
  return (
    <div>
        <ExploreSideBar/>
        <Outlet/>
    </div>
  )
}
