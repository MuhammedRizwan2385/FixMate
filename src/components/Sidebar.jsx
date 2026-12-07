import React from 'react'
import { NavLink } from 'react-router-dom'


function Sidebar() {
const menuItems=[
  {name:"Dashboard",path:'/dashboard'},
  {name:"Customers",path:'/customers'},
  {name:"Repairs",path:'/repairs'},
  {name:"Technicians",path:'/technicians'},
  {name:"Payments",path:'/payments'},
 
]


  return (
    <div className='bg-dark text-white p-3 vh-100'>
      <h3 className='mb-4'>FixMate</h3>
      
      <ul className='nav flex-column'>
        {menuItems.map((item)=>(
          <li className='mb-2 nav-item' key={item.path}>
            <NavLink to={item.path} 
            className={({isActive})=>
            `nav-link text-white rounded ${isActive? 'bg-primary':''
            }`
            }
            >
              {item.name}
            </NavLink>
          </li>
        )
      )

        }

      </ul>
    </div>
  )
}

export default Sidebar
