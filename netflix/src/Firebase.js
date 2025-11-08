
import { initializeApp } from "firebase/app";
import {getAuth , createUserWithEmailAndPassword , signInWithEmailAndPassword , signOut}  from "firebase/auth";
import {getFirestore , addDoc , collection} from "firebase/firestore";
import {toast} from 'react-toastify'

const firebaseConfig = {
    apiKey: "AIzaSyD2KfLP9Y66NlL-FRuN148Ghxpfwg4FsKo",
    authDomain: "netflix-54dd8.firebaseapp.com",
    projectId: "netflix-54dd8",
    storageBucket: "netflix-54dd8.firebasestorage.app",
    messagingSenderId: "556872646864",
    appId: "1:556872646864:web:7d040e9559e409a0f7ded5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const DB=getFirestore(app);

const signup=async (name,email,password)=>{
    try{
        const res= await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(DB,'user'), {
            uid:user.uid,
            name,
            authProvider:'local',
            email,
        })
    }catch(e){
        console.log(e);
       toast.error(e.code.split('/')[1].split('-').join(' '));
    }
}

const login=async (email,password)=>{
    try{
        await signInWithEmailAndPassword(auth, email, password);
    }catch(e){
        console.log(e);
        toast.error(e.code.split('/')[1].split('-').join(' '));
    }
}

const logout= ()=>{
    signOut(auth);
}
export {auth, login, logout , DB , signup}