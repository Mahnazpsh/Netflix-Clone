import React from 'react';
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'


const Footer = () => {
    return (<div className='footer px-[30px] py-[6%] max-w-[1000px] mx-auto '>
        <div className='footer_icons  flex gap-[20px] mx-2.5 mb-8'>
            <img className='w-[30px] max-[800px]:w-[25px] cursor-pointer' src={facebook_icon} alt=''/>
            <img className='w-[30px] max-[800px]:w-[25px] cursor-pointer' src={instagram_icon} alt=''/>
            <img className='w-[30px] max-[800px]:w-[25px] cursor-pointer' src={twitter_icon} alt=''/>
            <img className='w-[30px] max-[800px]:w-[25px] cursor-pointer' src={youtube_icon} alt=''/>

        </div>
        <ul className='grid  grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-[15px] mb-[30px] list-none max-[800px]:grid-cols-[auto_auto] max-[800px]:gap-[8px] max-[800px]:text-[14px] '>
            <li>Audio Description</li>
            <li>Help Center</li>
            <li>Gift Cards</li>
            <li>Media Center</li>
            <li>Investor Relations</li>
            <li>Jobs</li>
            <li>Terms of Use</li>
            <li>Privacy</li>
            <li>Legal Notice</li>
            <li>Cookie Preferences</li>
            <li>Corporate Information</li>
            <li>Contact US</li>

        </ul>
        <p className='copyright-text text-gray-500 text-sm'> ©️ 2025 netflix-MAHNAZ</p>


    </div>);
};

export default Footer;
