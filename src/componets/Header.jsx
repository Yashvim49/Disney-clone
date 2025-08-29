import React, { useState } from 'react'
import logo from '../assets/Images/Disney_Plus_logo.svg';
import { HiHome, HiMagnifyingGlass, HiStar, HiPlayCircle, HiTv } from "react-icons/hi2";
import { HiPlus, HiDotsVertical } from "react-icons/hi";
import HeaderItem from './HeaderItem';
function Header() {
    const [toggle,setToggel]=useState(false);
    const menu = [
        {
            name: "HOME",
            icon: HiHome
        },
        {
            name: "SEARCH",
            icon: HiMagnifyingGlass
        },
        {
            name: "WATCHLIST",
            icon: HiPlus
        },
        {
            name: "ORIGINALS",
            icon: HiStar
        },
        {
            name: "MOVIES",
            icon: HiPlayCircle
        },
        {
            name: "SERIES",
            icon: HiTv
        },
    ]
    return (
        <div className='flex items-center justify-between p-5'>
            <div className='flex gap-8 items-center'>
                <img src={logo} className='w-[80px] object-cover md:w-[115px]' />
                <div className='hidden md:flex gap-8'>
                    {menu.map((item) => (
                        <HeaderItem name={item.name} Icon={item.icon} />
                    ))}
                </div>
                <div className='flex md:hidden gap-5'>
                    {menu.map((item, index) => index < 3 && (
                        <HeaderItem name={''} Icon={item.icon} />
                    ))}
                    <div className='md:hidden' onClick={()=>setToggel(!toggle)}>
                        <HeaderItem name={''} Icon={HiDotsVertical} />
                        {toggle? <div className='absolute mt-3 bg-[#121212] border-[1px] border-gray-700 px-5 py-4 p-3'>
                            {menu.map((item, index) => index > 2 && (
                                <HeaderItem name={item.name} Icon={item.icon} />
                            ))}
                        </div>:null}
                    </div>
                </div>
            </div>
            <img src='https://i.pinimg.com/736x/5e/17/8a/5e178a193ea3fe26066e94babd385d55.jpg'
                className='w-[40px]  rounded-full ' />
        </div>
    )
}

export default Header
