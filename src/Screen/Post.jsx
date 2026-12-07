import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Form,
  Card,
  Row,
  Col,
  InputNumber,
  message,
  Button,
  Popconfirm,
} from "antd";

import CustomInput from "../Components/Input";
import CustomSelect from "../Components/Select";
import CustomTextArea from "../Components/Textarea";
import CustomCheckbox from "../Components/Checkbox";
import CustomButton from "../Components/Button";

import { dummyDataUrl, patchDeleteUrl } from "../constants/constants";

export default function Post() {
  const [form] = Form.useForm();
  const [data, setData] = useState([]); //GET
  const [editId, setEditId] = useState(null); //PAtch

  const fetchGet = async () => {
    try {
      const token = localStorage.getItem("access");
      console.log("token being sent:", token ? "present" : "MISSING");
      const response = await axios.get(dummyDataUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setData(response.data);
      console.log("data fetched successfully", data);
    } catch (error) {
      console.log("Get Error", error.response?.status, error.response?.data);
    }
  };
  useEffect(() => {
    fetchGet();
  }, []);

  const handleSubmit = async (values) => {
    const payload = {
      first_name: values.first_name,
      last_name: values.last_name,
      email: values.email,
      phone_number: values.phone_number,
      age: values.age,
      gender: values.gender,
      address: values.address,
      is_active: values.is_active,
    };

    console.log("Payload:", payload);

    try {
      if (editId) {
        const response = await axios.patch(
          `${patchDeleteUrl}${editId}/`,
          payload,
        );
        console.log(response.data);
        fetchGet();
        message.success("Updated Successfully!");
      } else {
        const response = await axios.post(dummyDataUrl, payload);
        console.log(response.data);
        fetchGet();
        message.success("Posted Successfully!");
      }
      setEditId(null);
      form.resetFields();
    } catch (error) {
      console.log("Post Error", error.response?.status, error.response?.data);
      message.error("Post Failed!");
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    form.setFieldsValue({
      first_name: item.first_name,
      last_name: item.last_name,
      email: item.email,
      phone_number: item.phone_number,
      age: item.age,
      gender: item.gender,
      address: item.address,
      is_active: item.is_active,
    });
    window.scrollTo({ top: 0, behaviour: "smooth" });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${patchDeleteUrl}${id}/`);

      await fetchGet();
      console.log("deleted successfully", id);
    } catch (error) {
      console.log("Something went wrong");
    }
  };

  return (
    <Card title="Student Registration">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ is_active: true }}
      >
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <CustomInput
              label="First Name"
              name="first_name"
              placeholder="Enter First Name"
              rules={[{ required: true, message: "Enter first name" }]}
            />
          </Col>

          <Col xs={24} md={12}>
            <CustomInput
              label="Last Name"
              name="last_name"
              placeholder="Enter Last Name"
              rules={[{ required: true, message: "Enter last name" }]}
            />
          </Col>

          <Col xs={24} md={12}>
            <CustomInput
              label="Email"
              name="email"
              placeholder="Enter Email"
              type="email"
              rules={[
                { required: true, message: "Enter email" },
                { type: "email", message: "Enter valid email" },
              ]}
            />
          </Col>

          <Col xs={24} md={12}>
            <CustomInput
              label="Phone Number"
              name="phone_number"
              placeholder="Enter Phone Number"
              rules={[{ required: true, message: "Enter phone number" }]}
            />
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              label="Age"
              name="age"
              rules={[{ required: true, message: "Enter age" }]}
            >
              <InputNumber style={{ width: "100%" }} min={1} />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <CustomSelect
              label="Gender"
              name="gender"
              placeholder="Select Gender"
              rules={[{ required: true, message: "Select gender" }]}
              options={[
                { label: "Male", value: "Male" },
                { label: "Female", value: "Female" },
                { label: "Other", value: "Other" },
              ]}
            />
          </Col>

          <Col xs={24}>
            <CustomTextArea
              label="Address"
              name="address"
              placeholder="Enter Address"
              rules={[{ required: true, message: "Enter address" }]}
            />
          </Col>

          <Col xs={24}>
            <CustomCheckbox name="is_active" label="Active" />
          </Col>

          <Col xs={24}>
            <CustomButton label={editId ? "Update" : "Submit"} />
          </Col>
        </Row>
      </Form>
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.first_name}</h3>
          <h3>{item.last_name}</h3>
          <Button
            type="primary"
            onClick={() => handleEdit(item)}
            style={{ marginRight: 8 }}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete this student?"
            onConfirm={() => handleDelete(item.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </div>
      ))}
    </Card>
  );
}
