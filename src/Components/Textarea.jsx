import React from "react";
import { Form, Input } from "antd";

export default function CustomTextArea({
  label,
  name,
  placeholder,
  rules = [],
}) {
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <Input.TextArea rows={3} placeholder={placeholder} />
    </Form.Item>
  );
}
