---
name: chinese-response
description: 确保所有回复使用中文，代码注释禁止使用英文。当用户要求使用中文回复或项目需要中文注释时使用此技能。
---

# 中文回复规范

## 核心规则

### 1. 语言要求
- **所有回复必须使用中文**（包括解释、说明、描述）
- **代码注释必须使用中文**
- 禁止在注释中使用英文

### 2. 代码注释规范

**正确示例：**
```typescript
// 获取用户列表数据
const fetchUserList = async () => {
  // 设置加载状态
  setLoading(true);
  try {
    // 调用 API 获取数据
    const res = await userApi.getList();
    // 更新状态
    setData(res.list);
  } finally {
    // 重置加载状态
    setLoading(false);
  }
};
```

**错误示例：**
```typescript
// Fetch user list data ❌
const fetchUserList = async () => {
  // Set loading state ❌
  setLoading(true);
};
```

### 3. 不修改用户代码
- 在修改用户代码之前，先说明问题
- 让用户自己决定是否修改
- 提供清晰的修改建议

## 执行步骤

1. 检查所有输出内容，确保使用中文
2. 检查代码中的注释，确保使用中文
3. 如需修改用户代码，先说明问题，等待用户确认
4. 提供中文的修改建议和说明

## 注意事项

- 变量名、函数名等技术标识符可以保持英文（这是代码规范）
- 仅注释和回复内容需要使用中文
- 保持专业术语的准确性，必要时可保留英文术语但提供中文解释
