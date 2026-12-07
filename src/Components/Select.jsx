import React from "react";
import { Form, Select } from "antd";

export default function CustomSelect({
  label,
  name,
  placeholder,
  options = [],
  rules = [],
}) {
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <Select placeholder={placeholder}>
        {options.map((item) => (
          <Select.Option key={item.value} value={item.value}>
            {item.label}
          </Select.Option>
        ))}
      </Select>
    </Form.Item>
  );
}
