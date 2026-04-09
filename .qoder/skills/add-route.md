# Skill: 添加路由配置

## 描述

在 React Router 中添加新的页面路由配置。

## 使用场景

- 创建新页面后需要添加到路由系统
- 需要配置页面访问路径时

## 参数

- `pageName`: 页面组件名称（如：UserLog）
- `pagePath`: 页面组件路径（如：@/views/userLog）
- `routePath`: 路由路径（如：/userLogList）
- `needAuth`: 是否需要登录权限（可选，默认为 true）

## 执行步骤

1. 打开 `src/router/index.tsx`
2. 导入页面组件
3. 在 layout 的 children 中添加路由配置

## 示例

### 输入

```
pageName: UserLog
pagePath: @/views/userLog
routePath: /userLogList
needAuth: true
```

### 修改内容

在 `src/router/index.tsx` 中：

1. 添加导入：
```typescript
import UserLog from "@/views/userLog";
```

2. 在 children 数组中添加：
```typescript
{ path: "/userLogList", element: <UserLog /> }
```

## 完整代码示例

```typescript
import { createBrowserRouter, Navigate } from "react-router-dom";

import NotFound from "@/views/NotFound";
import Forbidden from "@/views/Forbidden";
import Login from "@/views/login";
import Home from "@/views/home";
import Layout from "@/layout";
import RequireAuth from "@/components/RequireAuth";
import User from "@/views/user";
import Dashboard from "@/views/dashboard";
import Dept from "@/views/dept";
import Role from "@/views/role";
import Menu from "@/views/menu";
import Post from "@/views/post";
import Profile from "@/views/profile";
import UserLog from "@/views/userLog"; // 新增导入
import AuthLoader from "@/router/AuthLoader";
import RouteErrorBoundary from "@/router/RouteErrorBoundary";

const router = createBrowserRouter([
  {
    id: "layout",
    element: (
      <RequireAuth>
        <Layout />
      </RequireAuth>
    ),
    loader: AuthLoader,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/userList", element: <User /> },
      { path: "/deptList", element: <Dept /> },
      { path: "/roleList", element: <Role /> },
      { path: "/menuList", element: <Menu /> },
      { path: "/postList", element: <Post /> },
      { path: "/home", element: <Home /> },
      { path: "/profile", element: <Profile /> },
      { path: "/userLogList", element: <UserLog /> }, // 新增路由
    ],
  },

  { path: "/", element: <Navigate to="/home" />, errorElement: <RouteErrorBoundary /> },
  { path: "/login", element: <Login />, errorElement: <RouteErrorBoundary /> },
  { path: "/403", element: <Forbidden />, errorElement: <RouteErrorBoundary /> },
  { path: "*", element: <NotFound />, errorElement: <RouteErrorBoundary /> },
]);

export default router;
```

## 注意事项

1. 所有需要登录的页面都放在 layout 的 children 中
2. 页面组件使用 `@/` 别名导入
3. 路由路径命名规范：
   - 列表页：`/{module}List`（如：/userList）
   - 详情页：`/{module}Detail`（如：/userDetail）
4. layout 已包含 `RequireAuth` 和 `AuthLoader`，子路由自动继承权限控制
5. 不需要登录的页面（如登录页）放在 layout 外面
