
"use client"

import { useRouter } from "next/navigation";

const MyPrifle = () => {

 const router = useRouter()

    const handeleButton = () =>{
         router.push('/post')
    }
    return (
        <div>
            <h1>My Profile</h1>
            <button onClick={handeleButton}>Post Page Navigation</button>
        </div>
    );
};

export default MyPrifle;