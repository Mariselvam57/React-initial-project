import React from "react";
import { Button } from "antd";

export default function CustomButton({
  label,
  htmlType = "submit",
  type = "primary",
}) {
  return (
    <Button type={type} htmlType={htmlType}>
      {label}
    </Button>
  );
}
