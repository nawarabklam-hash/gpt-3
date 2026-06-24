import './navbar.css'
import React, { useState } from 'react'
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri'
import gpt3Logo from "../../assets/GPT-3.png"


function Menu() {
    return (
        <><p><a href='#home'>Home</a></p>
            <p><a href='#Wgpt3'>What is Gpt?</a></p>
            <p><a href='#possibility'>Open AI</a></p>
            <p><a href='#features'>Case Studies</a></p>
            <p><a href='#blog'>Library</a></p></>
    )
}

export default function Navbar() {
    const [toggleMenu, setToggleMenu] = useState(false)
    return (
        <div className='gpt3--navbar'>
            <div className='gpt3--navbar-links'>
                <div className='gpt3--navbar-links-logo'>
                    <img className='imgu' src={gpt3Logo} alt='gpt3Logo' />


                </div>
                <div className='gpt3--navbar-links-container'>
                    <Menu />

                </div>

            </div>
            <div className='gpt3--navbar-sign'>
                <p>Sign in </p>
                <button type='button'>
                    Sign up </button></div>
            {/* الجزء الخاص بالمنيو في الموبايل */}
            <div className='gpt3--navbar-menu'>
                {toggleMenu
                    ? <RiCloseLine color='#fff' size={27} onClick={() => setToggleMenu(false)} />
                    : <RiMenu3Line color='#fff' size={27} onClick={() => { setToggleMenu(true) }} />}
                {toggleMenu && (
                    <div className='gpt3--navbar-menu-container scale-up-center' >
                        <div className='gpt3--navbar-menu-container-links'>
                            <Menu />
                            <div className='gpt3--navbar-menu-container-links-sige'>
                                <p>Sign in </p>
                                <button type='button'>
                                    Sign up </button></div>


                        </div>
                    </div>
                )
                }
            </div>
        </div>
    )
}

