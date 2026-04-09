# Skill: 创建新页面

## 描述

根据项目规范创建一个新的功能页面，包括页面组件、样式文件和组件目录。

## 使用场景

- 需要添加新的功能模块页面时
- 需要保持与现有页面一致的代码风格时

## 参数

- `pageName`: 页面名称（英文，驼峰命名，如：userLog）
- `pageTitle`: 页面标题（中文，如：用户日志）
- `needModal`: 是否需要创建弹窗组件（可选，默认为 true）
- `modalName`: 弹窗组件名称（可选，如：createUserLog）

## 执行步骤

1. 在 `src/views/` 下创建页面目录 `{pageName}/`
2. 创建页面主文件 `index.tsx`
3. 创建样式文件 `index.module.css`
4. 如果需要弹窗，创建 `components/` 目录和弹窗组件
5. 创建对应的 API 文件（调用 create-api skill）

## 示例

### 输入

```
pageName: userLog
pageTitle: 用户日志
needModal: true
modalName: createUserLog
```

### 输出文件结构

```
src/views/userLog/
├── index.tsx              # 页面主组件
├── index.module.css       # 页面样式
└── components/
    └── createUserLog.tsx  # 创建/编辑弹窗
```

## 代码模板

### index.tsx 模板

```tsx
import { useEffect, useState } from "react";
import { Button, Form, Input, message, Space, Table } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import styles from "./index.module.css";
import { PageData, UserLogItem } from "@/types/api";
import userLogApi from "@/api/userLog";
import CreateUserLog from "./components/createUserLog";

export default function UserLog() {
  const [form] = Form.useForm();
  const [data, setData] = useState<UserLogItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<UserLogItem | null>(null);

  const fetchData = async (page = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const values = form.getFieldsValue();
      const res: PageData<UserLogItem> = await userLogApi.getList({
        page,
        pageSize,
        ...values,
      });
      setData(res.list);
      setPagination({
        current: page,
        pageSize,
        total: res.total,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = () => {
    fetchData(1, pagination.pageSize);
  };

  const handleReset = () => {
    form.resetFields();
    fetchData(1, pagination.pageSize);
  };

  const handleCreate = () => {
    setCurrentRecord(null);
    setIsCreateOpen(true);
  };

  const handleEdit = (record: UserLogItem) => {
    setCurrentRecord(record);
    setIsCreateOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await userLogApi.delete({ id });
      message.success("删除成功");
      fetchData(pagination.current, pagination.pageSize);
    } catch (error) {
      message.error("删除失败");
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "_id",
      key: "_id",
    },
    {
      title: "操作",
      key: "action",
      render: (_: unknown, record: UserLogItem) => (
        <Space>
          <Button type="link" onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record._id)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.searchBar}>
        <Form form={form} layout="inline">
          <Form.Item name="keyword" label="关键词">
            <Input placeholder="请输入关键词" allowClear />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" onClick={handleSearch}>
                查询
              </Button>
              <Button onClick={handleReset}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </div>

      <div className={styles.toolbar}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          新增
        </Button>
      </div>

      <Table
        dataSource={data}
        columns={columns}
        rowKey="_id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
          onChange: (page, pageSize) => fetchData(page, pageSize),
        }}
      />

      <CreateUserLog
        open={isCreateOpen}
        onCancel={() => setIsCreateOpen(false)}
        onSuccess={() => {
          setIsCreateOpen(false);
          fetchData(pagination.current, pagination.pageSize);
        }}
        record={currentRecord}
      />
    </div>
  );
}
```

### index.module.css 模板

```css
.container {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
}

.searchBar {
  margin-bottom: 20px;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}

.toolbar {
  margin-bottom: 20px;
}
```

### components/createUserLog.tsx 模板

```tsx
import { useEffect } from "react";
import { Form, Input, message, Modal } from "antd";
import userLogApi from "@/api/userLog";
import { UserLogItem } from "@/types/api";

interface CreateUserLogProps {
  open: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  record: UserLogItem | null;
}

export default function CreateUserLog({
  open,
  onCancel,
  onSuccess,
  record,
}: CreateUserLogProps) {
  const [form] = Form.useForm();
  const isEdit = !!record;

  useEffect(() => {
    if (open && record) {
      form.setFieldsValue(record);
    } else {
      form.resetFields();
    }
  }, [open, record, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (isEdit) {
        await userLogApi.update({ ...values, id: record._id });
        message.success("更新成功");
      } else {
        await userLogApi.create(values);
        message.success("创建成功");
      }
      onSuccess();
    } catch (error) {
      message.error(isEdit ? "更新失败" : "创建失败");
    }
  };

  return (
    <Modal
      title={isEdit ? "编辑用户日志" : "新增用户日志"}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="确定"
      cancelText="取消"
      width={600}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true, message: "请输入名称" }]}
        >
          <Input placeholder="请输入名称" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
```

## 注意事项

1. 页面组件使用函数式组件和 Hooks
2. 样式使用 CSS Modules（`.module.css`）
3. 使用 Ant Design 5 的组件
4. 状态管理使用 Zustand（如需要）
5. API 调用统一放在 `src/api/` 目录
6. 类型定义统一放在 `src/types/api.ts`
7. 使用 `@/` 别名导入项目模块
