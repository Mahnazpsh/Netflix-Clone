import React from 'react';
import Navbar from '../../components/Navbar/Navbar.jsx';
import hero_banner from '../../assets/hero_banner.jpg';
import hero_title from '../../assets/hero_title.png';
import play_icon from '../../assets/play_icon.png';
import info_icon from '../../assets/info_icon.png';
import TitleCards from "../../components/TitleCards/TitleCards.jsx";
import Footer from "../../components/Footer/Footer.jsx";

const Home = () => {
    return (
        <>
         <Navbar />
        <div className="home relative w-full h-screen overflow-x-hidden">
            <img
                src={hero_banner}
                alt=""
                className="w-full h-full object-cover absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent -z-10"
            />


            <div className="absolute bottom-0 left-0 right-0 text-white px-12 pb-10">
                <img src={hero_title} alt="" className="max-[800px]:mb-[10px] max-[800px]:w-[40%] max-[500px]:hidden mb-4 max-w-[400px]" />
                <p className="max-[800px]:text-[12px] max-[800px]:mb-[10px] text-lg mb-3">banner caption banner caption banner caption banner caption banner caption banner caption banner caption</p>

                <div className=" max-[1024px]:mb-[30px] flex gap-3 mb-6">
                    <button className="p-2  max-[500px]:px-[4px] max-[500px]:py-[10px]  max-[500px]:gap-[5px] max-[500px]:text-[10px]  border-0 outline-0 inline-flex items-center gap-2 text-sm bg-white rounded cursor-pointer text-black font-semibold hover:bg-white/50 transition">
                        <img className="max-[800px]:w-[20px] max-[500px]:w-[15px] w-[25px]" src={play_icon} alt="" />
                        Play
                    </button>
                    <button className="p-2  max-[500px]:px-[4px] max-[500px]:py-[10px]  max-[500px]:gap-[5px] max-[500px]:text-[10px] border-0 outline-0 inline-flex items-center gap-2 text-sm bg-white/40 rounded cursor-pointer text-white font-semibold hover:bg-white/20 transition">
                        <img className="w-[25px]  max-[500px]:w-[15px]" src={info_icon} alt="" />
                        More info
                    </button>
                </div>
                <div className=" max-[800px]:pl-[4%] max-[1024px]:hidden relative w-full">
                    <TitleCards />
                </div>
            </div>
        </div>
            <div className='max-[800px]:pl-[4%] relative px-12 pb-20 bg-black'>
                <TitleCards title={"blockbuster Movies"} category={"top_rated"} />
                <TitleCards title={"Only On Netflix"} category={"popular"}/>
                <TitleCards title={"UpComing"} category={"upcoming"} />
                <TitleCards title={"Top Pics For You"} category={"now_playing"} />

            </div>
            <Footer/>
        </>


    );
};

export default Home;
