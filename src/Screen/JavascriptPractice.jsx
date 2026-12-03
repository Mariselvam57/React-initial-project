import { Button } from "antd";
import React from "react";

export default function JavascriptPractice() {
  const Name = "Mariselvam";
  const Number = 12333;
  const bool = true;
  const array = ["mari", "selvam", "M"];

  //   const value = array[0];
  const value1 = array.push("python");
  const value = array[3];

  const value2 = array.unshift("My_name :"); //add first
  const value3 = array.pop(); // remove last

  const handleCheck = () => {
    console.log("DataType : ", typeof Name);
    console.log("DataType : ", typeof Number);
    console.log("DataType : ", typeof bool);

    console.log("value : ", value);
    console.log("value1", value1);
    console.log("array data :", array);
    console.log("value2", value2);
    console.log("array data :", array);
    console.log("value3", value3);
    console.log("array data :", array);
  };

  return (
    <div>
      <h1>JavascriptPractice</h1>
      <Button onClick={handleCheck}> Check Console </Button>
    </div>
  );
}
