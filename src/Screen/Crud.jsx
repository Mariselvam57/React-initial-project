import React, { useState } from "react";
import axios from "axios";
import { dummyDataUrl, patchDeleteUrl } from "../constants/constants";
import {
  Button,
  Table,
  Form,
  Input,
  InputNumber,
  Select,
  message,
  Card,
  Row,
  Col,
  Space,
  Popconfirm,
} from "antd";

export default function Crud() {
  const [data, setData] = useState([]);
  const [showData, setShowData] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [updateMethod, setUpdateMethod] = useState(null);
  const [originalData, setOriginalData] = useState({});

  const [form] = Form.useForm();

  const GetApi = async () => {
    try {
      const response = await axios.get(dummyDataUrl);
      setData(response.data || []);
      setShowData(true);
    } catch (error) {
      console.log("Error", error);
    }
  };

  const PostApi = async (values) => {
    try {
      setLoading(true);

      if (editingId) {
        if (updateMethod === "PUT") {
          await axios.put(`${patchDeleteUrl}${editingId}/`, values);

          message.success("User Fully updated using Put");
        } else if (updateMethod === "PATCH") {
          // Find only changed fields
          const changedFields = Object.fromEntries(
            Object.entries(values).filter(
              ([key, value]) => value !== originalData[key],
            ),
          );

          if (Object.keys(changedFields).length === 0) {
            message.info("No changes found!");
            return;
          }

          await axios.patch(`${patchDeleteUrl}${editingId}/`, changedFields);
          message.success("User partially updated using PATCH!");
        }
        // PATCH: this is the axios.patch
      } else {
        // CREATE
        await axios.post(dummyDataUrl, values);
        message.success("User created successfully!");
      }

      form.resetFields();
      setEditingId(null);
      setUpdateMethod(null);

      // Refresh table after creating user
      await GetApi();
    } catch (error) {
      console.log("POST Error:", error.response?.data);
      console.log("Status:", error.response?.status);
    } finally {
      setLoading(false);
    }
  };

  // EDIT: load row into the form
  const handleEdit = (record) => {
    setEditingId(record.id);
    setOriginalData(record);
    form.setFieldsValue(record);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    form.resetFields();
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${patchDeleteUrl}${id}/`);
      message.success("User deleted successfully!");

      if (editingId === id) handleCancelEdit();
      await GetApi();
    } catch (error) {
      console.log("Delete Error:", error.response?.data);
      message.error("Failed to delete user");
    }
  };

  // Table columns
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "First Name",
      dataIndex: "first_name",
      key: "first_name",
    },
    {
      title: "Last Name",
      dataIndex: "last_name",
      key: "last_name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone Number",
      dataIndex: "phone_number",
      key: "phone_number",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Status",
      dataIndex: "is_active",
      key: "is_active",
      render: (isActive) => (isActive ? "Active" : "Inactive"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Delete this user?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* CREATE USER FORM */}
      <Card
        title={editingId ? "Edit User" : "Create User"}
        style={{ marginBottom: "20px" }}
      >
        <Form form={form} layout="vertical" onFinish={PostApi}>
          <Row gutter={16}>
            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="First Name"
                name="first_name"
                rules={[{ required: true, message: "Enter first name" }]}
              >
                <Input placeholder="Enter first name" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Last Name"
                name="last_name"
                rules={[{ required: true, message: "Enter last name" }]}
              >
                <Input placeholder="Enter last name" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Enter email" },
                  { type: "email", message: "Enter valid email" },
                ]}
              >
                <Input placeholder="Enter email" />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Phone Number"
                name="phone_number"
                rules={[{ required: true, message: "Enter phone number" }]}
              >
                <Input placeholder="Enter phone number" maxLength={15} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Age"
                name="age"
                rules={[{ required: true, message: "Enter age" }]}
              >
                <InputNumber
                  placeholder="Enter age"
                  min={1}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Gender"
                name="gender"
                rules={[{ required: true, message: "Select gender" }]}
              >
                <Select placeholder="Select gender">
                  <Select.Option value="Male">Male</Select.Option>
                  <Select.Option value="Female">Female</Select.Option>
                  <Select.Option value="Other">Other</Select.Option>
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={16}>
              <Form.Item
                label="Address"
                name="address"
                rules={[{ required: true, message: "Enter address" }]}
              >
                <Input.TextArea placeholder="Enter address" rows={2} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={8}>
              <Form.Item
                label="Status"
                name="is_active"
                initialValue={true}
                rules={[{ required: true, message: "Select status" }]}
              >
                <Select>
                  <Select.Option value={true}>Active</Select.Option>
                  <Select.Option value={false}>Inactive</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Space>
            {!editingId ? (
              <Button type="primary" htmlType="submit" loading={loading}>
                Submit
              </Button>
            ) : (
              <>
                <Button
                  type="primary"
                  loading={loading}
                  onClick={() => {
                    setUpdateMethod("PUT");
                    form.submit();
                  }}
                >
                  PUT Update
                </Button>

                <Button
                  type="primary"
                  loading={loading}
                  onClick={() => {
                    setUpdateMethod("PATCH");
                    form.submit();
                  }}
                >
                  PATCH Update
                </Button>

                <Button onClick={handleCancelEdit}>Cancel</Button>
              </>
            )}
          </Space>
        </Form>
      </Card>

      {/* GET USERS TABLE */}
      <Button style={{ marginLeft: "20px" }} type="primary" onClick={GetApi}>
        Get Data
      </Button>

      {showData && (
        <div style={{ marginTop: "20px" }}>
          <Table
            columns={columns}
            dataSource={data}
            rowKey="id"
            bordered
            pagination={{ pageSize: 5 }}
            scroll={{ x: "max-content" }}
          />
        </div>
      )}
    </div>
  );
}
