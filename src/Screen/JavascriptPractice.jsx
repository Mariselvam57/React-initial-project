import { Button } from "antd";
import React from "react";

export default function JavascriptPractice() {
  const Name = "Mariselvam";
  const Number = 12333;
  const bool = true;

  const skills = [
    "Python",
    "JavaScript",
    "React",
    "SQL",
    "Django",
    "Bootstrap",
  ];
  //   const result = skills.push("PostgreSql");   //add last
  // const result = skills.pop();                  // remove last
  //   const result = skills.unshift("Html"); //add first
  const result = skills.shift(); //remove first

  //Map function

  const Array = [10, 20, 30, 40, 50, 60];
  const names = ["mari", "selvam", "nandu"];

  // const results = Array.map((i) => i / 2);

  //   const results = names.map((item) => item.toUpperCase());

  //   const results = Array.filter((item) => item > 30);
  //   const results = names.filter((item) => item == "mari");
  //   const results = names.filter((item) => item.length < 6);

  //   const results = Array.find((item) => item < 50);   // find is print first matching item

  const users = [
    { id: 1, name: "Mari" },
    { id: 2, name: "Selvam" },
    { id: 3, name: "Ram" },
  ];

  // const results = users.find((item) => item.id === 2);

  // looping

  //   const results = skills.forEach((item) => {
  //     console.log(item);
  //   });

  //reduce()

  //   const results = Array.reduce((total, item) => {
  //     return total + item;
  //   }, 10);

  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Keyboard", price: 2000 },
  ];

  const results = products.reduce((acc, crr) => {
    return acc + crr.price;
  }, 0);

  //array destructuring

  const user = {
    name: "Mari",
    age: 25,
    city: "Chennai",
  };

  //   const { name, age, city } = user;
  //   console.log(name);
  //   console.log(age);
  //   console.log(city);

  const age = 15;

  if (age >= 18) {
    console.log("Eligible to vote");
  } else {
    console.log("You Are Not Eligible for vote");
  }
  const marks = 75;

  if (marks >= 90) {
    console.log("Grade A");
  } else if (marks >= 75) {
    console.log("Grade B");
  } else if (marks >= 50) {
    console.log("Grade C");
  } else {
    console.log("Fail");
  }

  const handleCheck = () => {
    console.log("DataType : ", typeof Name);
    console.log("DataType : ", typeof Number);
    console.log("DataType : ", typeof bool);
    console.log(skills[0]); // Python
    console.log(skills[1]); // JavaScript
    console.log(skills.length); // 6
    console.log(result);
    console.log(skills);
    console.log(results);
  };

  return (
    <div>
      <h1>JavascriptPractice</h1>
      <Button onClick={handleCheck}> Check Consolee </Button>
    </div>
  );
}
