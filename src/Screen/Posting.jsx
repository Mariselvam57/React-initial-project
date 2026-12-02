import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Form, Input, Button, Card, message, Space } from "antd";
import { crudUrl } from "../constants/constants";

const { TextArea } = Input;

export default function Posting() {
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const formRef = useRef(null);

  const [form] = Form.useForm();

  // GET API
  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${crudUrl}/posts`);
      setResult(response.data);
    } catch (error) {
      console.log("GET Error:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // EDIT BUTTON
  const handleEdit = (item) => {
    setEditId(item.id);

    form.setFieldsValue({
      title: item.title,
      body: item.body,
    });
    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    message.success("Post updated successfully!");
  };

  // CREATE / UPDATE
  const onSubmit = async (values) => {
    setLoading(true);

    try {
      if (editId !== null) {
        // PATCH API
        await axios.patch(`${crudUrl}/posts/${editId}`, {
          title: values.title,
          body: values.body,
        });

        setEditId(null);
      } else {
        // POST API
        await axios.post(`${crudUrl}/posts`, {
          title: values.title,
          body: values.body,
          userId: Number(localStorage.getItem("userId")),
        });

        message.success("Post created successfully!");
      }

      form.resetFields();
      await fetchPosts();
    } catch (error) {
      console.log("API Error:", error.response?.data || error.message);
      message.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setEditId(null);
    form.resetFields();
  };
  //Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${crudUrl}/posts/${id}`);

      message.success("Post deleted successfully!");
      console.log("deleted successfully");

      // Refresh post list
      await fetchPosts();
    } catch (error) {
      console.log("Delete Error:", error.response?.data || error.message);
      message.error("Unable to delete post");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto" }}>
      <Card
        ref={formRef}
        title={editId !== null ? "Edit Post" : "Create New Post"}
      >
        <Form form={form} layout="vertical" onFinish={onSubmit}>
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: "Please enter title" }]}
          >
            <Input placeholder="Enter title" />
          </Form.Item>

          <Form.Item
            label="Body"
            name="body"
            rules={[{ required: true, message: "Please enter body" }]}
          >
            <TextArea rows={4} placeholder="Enter post content" />
          </Form.Item>

          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              {editId !== null ? "Update" : "Submit"}
            </Button>

            {editId !== null && <Button onClick={handleCancel}>Cancel</Button>}
          </Space>
        </Form>
      </Card>

      <Card title="Post List" style={{ marginTop: 20 }}>
        {result.map((item) => (
          <Card key={item.id} size="small" style={{ marginBottom: 12 }}>
            <h3>{item.title}</h3>

            <p>{item.body}</p>

            <p>User ID: {item.userId}</p>

            <Button type="primary" onClick={() => handleEdit(item)}>
              Edit
            </Button>
            <Button danger onClick={() => handleDelete(item.id)}>
              Delete
            </Button>
          </Card>
        ))}
      </Card>
    </div>
  );
}
