import React from 'react'
import { NavLink } from 'react-router-dom';

const NavBar = () => {
    return (
        <>
            <ul className='flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0'>
                <li>
                    <NavLink to='' className={({ isActive }) => `${isActive ? 'text-blue-500' : 'text-gray-700'} text-xl`}>
                        All Movies
                    </NavLink>
                </li>
                <li>
                    <NavLink to='/favourite' className={({ isActive }) => `${isActive ? 'text-blue-500' : 'text-gray-700'} text-xl`}>
                        Favourite Movies
                    </NavLink>
                </li>
            </ul>
        </>
    )
}

export default NavBar