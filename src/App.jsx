import React from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import RoomCard from './components/RoomCard';

export default function app() {
  return(
    <>
      <Header/>
      <Hero/>
      <RoomCard/>
   </>
  );
}

