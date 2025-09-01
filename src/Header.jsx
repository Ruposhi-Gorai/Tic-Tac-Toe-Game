import React from "react";

export function Abc() {
  let status = 0;
  if (status) {
    console.log(!status);
  } else {
    console.log(status);
  }
  return (
    <>
      <div style={{ fontSize: "30px", textAlign: "center" }}>Ruposhi</div>;
      <h1 style={
        status === 0 
        ? 
        { color: "green" , textAlign: 'center'} 
        : 
        ""
        }>Welcome</h1>      
    </>
  );
}
