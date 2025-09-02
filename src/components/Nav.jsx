import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav(){
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">OneSight</div>
        <div className="spacer" />
        <NavLink className={({isActive}) => 'link' + (isActive?' active':'')} to="/dashboard">Dashboard</NavLink>
        <NavLink className={({isActive}) => 'link' + (isActive?' active':'')} to="/deliverables">Deliverables</NavLink>
        <NavLink className={({isActive}) => 'link' + (isActive?' active':'')} to="/partners">Partners</NavLink>
      </div>
    </nav>
  )
}

