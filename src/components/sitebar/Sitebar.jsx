import React from 'react'
import { Link } from 'react-router-dom'

export const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard',keys: "/" },
    { name: 'Users', keys: "/users" },
    { name: 'Githubfinder', keys:"/githubfinder"  },
  ]

  return (
    <div className="flex flex-col h-full p-4 bg-blue-600 text-white">
      <h1 className="text-2xl font-bold mb-8 text-center">My Dashboard</h1>

      <ul className="flex-1 space-y-2">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-3 p-3 rounded hover:bg-blue-700 cursor-pointer transition"
          >
            {item.icon}
            <Link to={item.keys}>{item.name}</Link>
          </li>
        ))}
      </ul>

      <div className="border-t border-blue-400 pt-4">
        <div className="flex items-center gap-3 p-3 hover:bg-blue-700 rounded cursor-pointer">
          {/* <LogOut size={20} /> */}
          <span>Logout</span>
        </div>
      </div>
    </div>
  )
}
