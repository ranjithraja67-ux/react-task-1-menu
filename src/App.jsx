import React from 'react';
import Header from './Header';
import MenuItem from './Menu-item';
import Footer from './Footer';

const App = () => {
  return (
    <div>
      <Header />
      <MenuItem name="ice-cream" price={49}/>
      <MenuItem name="Idiyappam" price={99}/>
      <MenuItem name="Coconut-Milk" price={49}/>
      <MenuItem name="Sandwich" price={249}/>
      <Footer />
    </div>
  );
}

export default App;
