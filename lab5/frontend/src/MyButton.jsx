// // rfce
// // rafce
// import { useState } from 'react';
// // import React from 'react'

// const MyButton = () => {

//     // let click=0;
//     const [count,setCount]=useState(0);

//     function AddClick(){
//       setCount(count+1);
//       console.log("Button clicked:",count);

//     }
//     function SubClick(){
//       setCount(count-1);

//     }

//     // function handleClick(){
//     //     // alert("Button clicked");
//     //     // click++;
//     //     setCount(count+1);

//     //     console.log("Button clicked:",count)
//     }
//   return (
//     <div>
//         <p>Click on the button</p>
//         <h2>Button Clicked :{count}</h2>
//         <button onClick={Add1Click}>Add 1</button>
//         <button onClick={Sub1Click}>Sub 1</button>
//     </div>
//   );

// export default MyButton;

import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);

  function AddClick() {
    setCount(count + 1);
    console.log("Button clicked:", count);
  }

  function SubClick() {
    setCount(count - 1);
  }

  return (
    <div>
      <p>Click on the button</p>

      <h2>Button Clicked: {count}</h2>

      <button onClick={AddClick}>Add 1</button>
      <button onClick={SubClick}>Sub 1</button>
    </div>
  );
};

export default MyButton;