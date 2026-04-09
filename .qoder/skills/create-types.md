# Skill: 创建 TypeScript 类型定义

## 描述

为 API 接口创建 TypeScript 类型定义，确保类型安全。

## 使用场景

- 新增 API 模块需要定义数据类型
- 需要为页面组件定义 Props 类型

## 参数

- `typeName`: 类型名称（帕斯卡命名，如：UserLogItem）
- `fields`: 字段列表（数组，包含 name、type、required、description）
- `fileName`: 类型定义文件名（可选，默认为 index.ts）

## 执行步骤

1. 在 `src/types/` 目录下创建或修改类型定义文件
2. 定义接口或类型别名
3. 导出类型供其他模块使用

## 示例

### 输入

```
typeName: UserLogItem
fields:
  - { name: _id, type: string, required: true, description: 唯一标识 }
  - { name: userId, type: string, required: true, description: 用户ID }
  - { name: action, type: string, required: true, description: 操作类型 }
  - { name: content, type: string, required: false, description: 操作内容 }
  - { name: createTime, type: string, required: true, description: 创建时间 }
fileName: api.ts
```

### 输出

添加到 `src/types/api.ts`：

```typescript
// 用户日志项
export interface UserLogItem {
  _id: string;           // 唯一标识
  userId: string;        // 用户ID
  action: string;        // 操作类型
  content?: string;      // 操作内容
  createTime: string;    // 创建时间
}

// 分页数据包装
export interface PageData<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}
```

## 常用类型定义

### 分页列表页使用

```typescript
// 列表查询参数
export interface ListParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
}

// 分页响应数据
export interface PageData<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}
```

### 表单弹窗使用

```typescript
// 创建/编辑弹窗 Props
export interface CreateModalProps<T> {
  open: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  record: T | null;
}
```

### API 参数类型

```typescript
// 创建请求参数
export interface CreateUserLogParams {
  userId: string;
  action: string;
  content?: string;
}

// 更新请求参数
export interface UpdateUserLogParams extends CreateUserLogParams {
  id: string;
}

// 删除请求参数
export interface DeleteParams {
  id: string;
}
```

## 类型命名规范

1. **接口命名**：使用帕斯卡命名（PascalCase），如 `UserLogItem`
2. **泛型参数**：使用单个大写字母，如 `T`、`P`、`R`
3. **可选字段**：使用 `?` 标记，如 `content?: string`
4. **联合类型**：使用 `|` 分隔，如 `type: 'create' | 'update' | 'delete'`

## 使用示例

在页面组件中使用：

```tsx
import { UserLogItem, PageData } from "@/types/api";

// 状态定义
const [data, setData] = useState<UserLogItem[]>([]);
const [currentRecord, setCurrentRecord] = useState<UserLogItem | null>(null);

// API 调用
const fetchData = async (): Promise<PageData<UserLogItem>> => {
  return await userLogApi.getList({ page: 1, pageSize: 10 });
};
```

## 注意事项

1. 所有类型定义都导出（export）
2. 复杂类型优先使用 interface，简单类型可使用 type
3. 与后端字段保持一致，特别是 `_id` 和 `id` 的区别
4. 时间字段统一使用 string 类型
5. 可选字段需要标记 `?`
