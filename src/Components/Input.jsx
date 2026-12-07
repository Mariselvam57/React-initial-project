import React from "react";
import { Form, Input } from "antd";

export default function CustomInput({
  label,
  name,
  placeholder,
  rules = [],
  type = "text",
}) {
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <Input type={type} placeholder={placeholder} />
    </Form.Item>
  );
}
