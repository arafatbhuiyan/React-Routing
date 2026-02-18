import React from 'react';

const Link = ({route}) => {
    return (
        <nav>
            <ul>
                <li className=' hover:bg-white hover:text-black'><a href={route.path}>{route.name}</a></li>
            </ul>
        </nav>
    );
};

export default Link;