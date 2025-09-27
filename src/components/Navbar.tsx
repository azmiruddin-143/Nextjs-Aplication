import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className='flex justify-between container mx-auto my-6'>
            <h1>My Project</h1>
            <div className='flex gap-12'>
                <Link href='/'><h1>Home</h1></Link>
                <Link href='/about'><h1>About</h1></Link>
                <Link href='/post'><h1>Post</h1></Link>
                <Link href='/contact'><h1>Contact</h1></Link>
                
            </div>
            <button>SignIn</button>
        </div>
    );
};

export default Navbar;