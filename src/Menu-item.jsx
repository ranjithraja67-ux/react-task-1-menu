import React from 'react';

 function MenuItem(props) {
  return (
    <div>
      <h4>{props.name}</h4>
      <p>Price:{props.price}</p>
    </div>
  );
}

export default MenuItem;
