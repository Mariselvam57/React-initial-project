import React, { useState, useEffect } from "react";
import axios from "axios";
import { dummyDataUrl } from "../constants/constants";

export default function Get() {
  const [data, setData] = useState([]);

  const fetchApi = async () => {
    try {
      const response = await axios.get(dummyDataUrl);
      setData(response.data);
      console.log("DAta received Success", data);
    } catch (error) {
      console.log("Get Error", error);
    }
  };
  useEffect(() => {
    fetchApi();
  }, []);

  return (
    <div>
      <h1>Get</h1>
      <p>get all data here</p>
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.first_name}</h3>
        </div>
      ))}
    </div>
  );
}
