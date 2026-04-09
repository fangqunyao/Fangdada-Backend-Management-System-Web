# Skill: 创建 API 模块

## 描述

按照项目规范创建一个新的 API 模块文件，统一封装后端接口调用。

## 使用场景

- 新增功能模块需要对接后端接口时
- 需要保持 API 调用风格一致时

## 参数

- `moduleName`: 模块名称（英文，驼峰命名，如：userLog）
- `apiPrefix`: API 路径前缀（如：/admin/log）
- `apis`: 接口列表（数组，包含 name、method、path、description）

## 执行步骤

1. 在 `src/api/` 下创建文件 `{moduleName}.ts`
2. 导入 request 工具
3. 按照规范定义 API 方法
4. 默认导出 API 对象

## 示例

### 输入

```
moduleName: userLog
apiPrefix: /admin/log
apis:
  - { name: getList, method: get, path: /list, description: 获取列表 }
  - { name: create, method: post, path: /add, description: 创建 }
  - { name: update, method: put, path: /update, description: 更新 }
  - { name: delete, method: delete, path: /delete, description: 删除 }
```

### 输出

文件：`src/api/userLog.ts`

```typescript
import request from "../utils/request";

export default {
  // 获取列表
  getList<T = any>(params?: any): Promise<T> {
    return request.get<T>("/admin/log/list", params);
  },

  // 创建
  create<T = any>(params?: any): Promise<T> {
    return request.post<T>("/admin/log/add", params);
  },

  // 更新
  update<T = any>(params?: any): Promise<T> {
    return request.put<T>("/admin/log/update", params);
  },

  // 删除
  delete<T = any>(params?: any): Promise<T> {
    return request.delete<T>("/admin/log/delete", params);
  },
};
```

## 代码模板

```typescript
import request from "../utils/request";

export default {
{{#each apis}}
  // {{description}}
  {{name}}<T = any>(params?: any): Promise<T> {
    return request.{{method}}<T>("{{../apiPrefix}}{{path}}", params);
  },
{{/each}}
};
```

## 规范说明

1. 统一使用 `request` 工具（位于 `src/utils/request.ts`）
2. 所有方法使用泛型 `<T = any>`，调用时可指定返回类型
3. 方法名使用驼峰命名（如：getList、createUser）
4. 每个方法添加注释说明用途
5. 参数统一使用 `params` 对象
6. 默认导出 API 对象，方便页面中导入使用

## 常用 HTTP 方法

- `get`: 查询数据
- `post`: 创建数据
- `put`: 更新数据
- `delete`: 删除数据

## 使用示例

页面中导入使用：

```tsx
import userLogApi from "@/api/userLog";

// 获取列表
const res = await userLogApi.getList({ page: 1, pageSize: 10 });

// 创建
await userLogApi.create({ name: "测试" });

// 更新
await userLogApi.update({ id: "xxx", name: "新名称" });

// 删除
await userLogApi.delete({ id: "xxx" });
```
