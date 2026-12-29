import { Button, Card, Col, Input, Row, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { Option } from "antd/es/mentions";

const UsersFilter = () => {
  return (
    <Card>
      <Row justify="space-between">
        <Col span={16}>
          <Row gutter={20}>
            <Col span={8}>
              <Input.Search placeholder="Search" />
            </Col>
            <Col span={8}>
              <Select
                style={{ width: "100%" }}
                allowClear={true}
                placeholder="Select role"
              >
                <Option value="admin">Admin</Option>
                <Option value="manager">Manager</Option>
                <Option value="customer">Customer</Option>
              </Select>
            </Col>
            <Col span={8}>
              <Select style={{ width: "100%" }} placeholder="Status">
                <Option value="ban">Ban</Option>
                <Option value="active">Active</Option>
              </Select>
            </Col>
          </Row>
        </Col>
        <Col span={8} style={{ display: "flex", justifyContent: "end" }}>
          <Button type="primary" icon={<PlusOutlined />}>
            Add User
          </Button>
        </Col>
      </Row>
    </Card>
  );
};

export default UsersFilter;
