import React from 'react';
import Landing from './components/Landing';
import Schedule from './components/Schedule';
import Speakers from './components/Speakers';
import Prizes from './components/Prizes';
import FAQ from './components/FAQ';
import Rules from './components/Rules';
import Sponsors from './components/Sponsors';
import Reviews from './components/Reviews';
import Organizers from './components/Organizers';

function App() {
  return (
    <div>
      <Landing />
      <Speakers />
     <Organizers />
      <Schedule />
      <Prizes />
      
      <Sponsors />
      
     
      <FAQ />
      <Rules />

    </div>
  );
}

export default App;
