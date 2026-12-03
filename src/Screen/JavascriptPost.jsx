import React, { useState } from "react";
import axios from "axios";
import {
  Input,
  InputNumber,
  Button,
  Card,
  Switch,
  message,
  Row,
  Col,
  Space,
} from "antd";

/* global BigInt */

const { TextArea } = Input;

export default function DataTypes() {
  // Form states
  const [firstName, setFirstName] = useState("");
  const [age, setAge] = useState(null);
  const [isActive, setIsActive] = useState(true);
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [symbolName, setSymbolName] = useState("");

  // Object data
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  // Array data
  const [skills, setSkills] = useState("");

  const [loading, setLoading] = useState(false);

  // POST API
  const handlePost = async () => {
    try {
      if (!firstName || !age || !accountNumber) {
        message.warning("Please fill the required fields");
        return;
      }

      if (!/^\d+$/.test(accountNumber)) {
        message.warning("Account number must contain digits only");
        return;
      }

      setLoading(true);

      // BigInt
      const bigNumber = BigInt(accountNumber);

      // Symbol
      const userSymbol = Symbol(symbolName || "USER_ID");

      // Object
      const address = {
        city: city,
        state: state,
      };

      // Array
      const skillsArray = skills
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      // Function
      const getFullName = () => {
        return `${firstName} ${lastName}`.trim();
      };

      // JSON Payload
      const payload = {
        first_name: firstName,
        age: age,
        is_active: isActive,

        // Undefined
        middle_name: middleName.trim() ? middleName : undefined,

        // Null
        last_name: lastName.trim() ? lastName : null,

        // BigInt converted to string
        account_number: bigNumber.toString(),

        // Symbol converted to description
        user_symbol: userSymbol.description,

        // Object
        address: address,

        // Array
        skills: skillsArray,

        // Function result
        full_name: getFullName(),
      };

      console.log("POST Payload:", payload);

      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        payload,
      );

      console.log("POST Response:", response.data);

      message.success("User data posted successfully!");
    } catch (error) {
      console.log("POST Error:", error);
      message.error("Failed to post user data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "25px" }}>
      <Card title="JavaScript Data Types POST">
        <Row gutter={[16, 16]}>
          {/* STRING */}
          <Col xs={24} md={12}>
            <label>First Name (String)</label>
            <Input
              placeholder="Enter first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </Col>

          {/* NUMBER */}
          <Col xs={24} md={12}>
            <label>Age (Number)</label>
            <InputNumber
              style={{ width: "100%" }}
              placeholder="Enter age"
              min={1}
              value={age}
              onChange={setAge}
            />
          </Col>

          {/* BOOLEAN */}
          <Col xs={24} md={12}>
            <label>Active Status (Boolean)</label>
            <br />
            <Space>
              <Switch checked={isActive} onChange={setIsActive} />
              {isActive ? "Active" : "Inactive"}
            </Space>
          </Col>

          {/* UNDEFINED */}
          <Col xs={24} md={12}>
            <label>Middle Name (Undefined if empty)</label>
            <Input
              placeholder="Enter middle name (optional)"
              value={middleName}
              onChange={(e) => setMiddleName(e.target.value)}
            />
          </Col>

          {/* NULL */}
          <Col xs={24} md={12}>
            <label>Last Name (Null if empty)</label>
            <Input
              placeholder="Enter last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Col>

          {/* BIGINT */}
          <Col xs={24} md={12}>
            <label>Account Number (BigInt)</label>
            <Input
              placeholder="Enter large integer"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
            />
          </Col>

          {/* SYMBOL */}
          <Col xs={24} md={12}>
            <label>Symbol Description</label>
            <Input
              placeholder="Enter symbol description"
              value={symbolName}
              onChange={(e) => setSymbolName(e.target.value)}
            />
          </Col>

          {/* OBJECT */}
          <Col xs={24} md={12}>
            <label>City (Object)</label>
            <Input
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </Col>

          <Col xs={24} md={12}>
            <label>State (Object)</label>
            <Input
              placeholder="Enter state"
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
          </Col>

          {/* ARRAY */}
          <Col xs={24}>
            <label>Skills (Array)</label>
            <TextArea
              rows={3}
              placeholder="Enter skills separated by commas: Python, Django, React"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </Col>
        </Row>

        {/* POST BUTTON */}
        <div style={{ marginTop: "25px", textAlign: "right" }}>
          <Button type="primary" loading={loading} onClick={handlePost}>
            POST User Data
          </Button>
        </div>
      </Card>
    </div>
  );
}
