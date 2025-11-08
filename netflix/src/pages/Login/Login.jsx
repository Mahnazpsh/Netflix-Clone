import React, {useState} from 'react';
import logo from'../../assets/logo.png'
import {login , signup} from "../../Firebase.js";
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {

    const [signState , setSignState] = useState('sign in')
    const[name, setName] = useState('');
    const[email, setEmail] = useState('');
    const[password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);



    const user_auth=async (e)=>{
        e.preventDefault();
        setLoading(true);
        if(signState === 'sign in'){
            await login( email, password);
        }else{
            await signup(name ,email, password);
        }
        setLoading(false);
    }



    return (
        loading?<div className='login-spinner h-screen w-full flex items-center justify-center bg-black'>
            <img className='w-[60px]' src={netflix_spinner} alt="loading"/>
        </div>:
        <div className='login h-screen w-full bg-[linear-gradient(#0000007e,#0000007e),url("/background_banner.jpg")] bg-cover bg-center flex flex-col  px-[60px] py-[40px] max-[500px]:py-[15px] max-[500px]:px-[5%]'>
            <img className='login-logo w-[150px] mb-8  ' src={logo} alt='' />
                <div className='login-form w-full  bg-black/80 text-white rounded-lg max-w-[400px] mx-auto p-[60px]
                  max-[500px]:p-[20px] max-[500px]:mt-[30px]'>
                <h1 className='text-3xl font-semibold mb-7 ' >{signState}</h1>
                <form className='text-sm flex flex-col gap-4 '>
                    {signState === 'sign up' ? <input className='bg-gray-700 rounded outline-none w-full p-3 ' value={name} onChange={(e)=>{setName(e.target.value)}} type='text' placeholder='Username' /> : <></> }

                    <input className='bg-gray-700 rounded w-full p-3 outline-none' value={email} onChange={(e)=>{setEmail(e.target.value)}} type='email' placeholder='Email' />
                    <input className='bg-gray-700 rounded w-full p-3 outline-none' value={password} onChange={(e)=>{setPassword(e.target.value)}} type='password' placeholder='Password' />
                    <div>
                        <button onClick={user_auth}  className=' bg-red-600 w-full border-0 outline-0  text-white rounded text-base mt-8 p-4 cursor-pointer' type='submit'>{signState}</button>
                    </div>

                    <div className='form-help flex justify-between items-center text-gray-400 text-xs '>
                        <div className='remember flex items-center gap-2  mt-1'>
                            <input className='w-4 h-5 ' type='checkbox' />
                            <label cl>Remember me</label>
                        </div>
                        <p className='mt-1'>need help?</p>
                    </div>

                </form>
                    <div className='form-switch mt-10 text-gray-600' >
                        {signState === 'sign in' ?
                            <p>new to Netflix? <span className='ml-2 text-white cursor-pointer' onClick={()=>{setSignState('sign up')}}> Sign Up Now </span> </p>
                            :
                            <p>already have account ? <span  className='ml-2 text-white cursor-pointer' onClick={()=>{setSignState('sign in')}}> Sign in Now </span> </p> }

                    </div>
            </div>

        </div>
    );
};

export default Login;
