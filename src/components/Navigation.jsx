import React from 'react';

const Navigation = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><button className="hover:underline cursor-pointer text-white">Home</button></li>
        <li><button className="hover:underline cursor-pointer text-white">About</button></li>
        <li><button className="hover:underline cursor-pointer text-white">Contact</button></li>
      </ul>
    </nav>
  );
};

export { Navigation };