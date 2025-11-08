import React, {useEffect, useRef} from 'react';
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import './navBar.css'
import {logout} from "../../Firebase.js";

const Navbar = () => {
    const navRef = useRef();

    useEffect(() => {
        window.addEventListener('scroll', () => {
            if(window.scrollY >= 20 ) {
                navRef.current.classList.add('nav-dark');
            }else {
                navRef.current?.classList.remove( 'nav-dark');
            }
        })
    },[])




    return (
        <div ref={navRef} className='max-[800px]:py-[20px] max-[800px]:px-[4%]  w-full flex justify-between fixed text-[14px] text-[#e5e5e5] bg-gradient-to-b from-[rgba(0,0,0,0.7)] via-[rgba(0,0,0,0.7)] to-transparent z-10 px-[70px] py-[20px]'>

            <div className='flex items-center gap-[50px]'>
                <img className="max-[800px]:h-[25px] max-[500px]:h-[20px] w-[90px]" src={logo} alt="" />
                <ul className='max-[800px]:hidden flex gap-5 cursor-pointer list-none'>
                        <li >Home</li>
                        <li>Tv Shows</li>
                        <li>Movies</li>
                        <li>New & Popular</li>
                        <li>My lists</li>
                        <li>Brows My Languages</li>
                </ul>
            </div>


            <div className='max-[500px]:gap-[10px]  flex items-center gap-5 '>
                <img src={search_icon} alt="" className='w-5 cursor-pointer' />
                <p>Children</p>
                <img src={bell_icon} alt="" className='w-5 cursor-pointer' />
                <div className='flex items-center gap-2.5 cursor-pointer relative group ' >
                    <img src={profile_img} alt="" className='rounded w-[35px]' />
                    <img src={caret_icon} alt="" />
                    <div className=" absolute top-full right-0 w-max bg-gray-900 py-4 px-5 rounded-sm underline z-10  opacity-0 group-hover:opacity-100 transition-opacity" >
                        <p onClick={()=>{logout()}} className="text-sm cursor-pointer  ">Sign Out of Netflix</p>
                    </div>

                </div>
            </div>



        </div>

    );
};

export default Navbar;
