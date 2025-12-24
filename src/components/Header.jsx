import React from 'react';
import { Navigation } from './Navigation';

const Header = () => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">WordOmitter</h1>
        <Navigation />
      </div>
    </header>
  );
};

export { Header };