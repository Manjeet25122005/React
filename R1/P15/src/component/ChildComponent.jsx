import React from 'react';

const ChildComponent = React.memo(
    (props) => {

    console.log("Child Component go re-rendered again");

  return (
    <div>
      <button onClick={props.handleClick}>
        {props.buttonName}
      </button>
    </div>
  );
}
);
export default ChildComponent;

// React.memo -> wrap -> component re-render tabhi hoga jb props change honge nahi to re-render nhi hoga 
// if You are sendinng a funtion , then react.memo won't be able to save you from re-rendering

