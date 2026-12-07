import React from "react";
import { Form, Checkbox } from "antd";

export default function CustomCheckbox({ name, label }) {
  return (
    <Form.Item name={name} valuePropName="checked">
      <Checkbox>{label}</Checkbox>
    </Form.Item>
  );
}
