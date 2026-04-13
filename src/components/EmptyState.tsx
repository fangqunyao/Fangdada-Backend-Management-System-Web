import React from 'react';
import { Empty, Button } from 'antd';
import { 
  InboxOutlined, 
  SearchOutlined, 
  ExclamationCircleOutlined 
} from '@ant-design/icons';

/**
 * 空状态类型
 */
type EmptyStateType = 'default' | 'search' | 'error';

/**
 * 空状态组件的属性接口
 */
interface EmptyStateProps {
  /** 描述文字，默认为"暂无数据" */
  description?: string;
  /** 操作按钮文字，可选 */
  actionText?: string;
  /** 操作按钮回调函数，可选 */
  onAction?: () => void;
  /** 空状态类型，默认为'default' */
  type?: EmptyStateType;
}

/**
 * 图标配置映射
 * 根据不同类型的空状态返回对应的图标和渐变色
 */
const iconConfig: Record<EmptyStateType, { 
  icon: React.ReactNode; 
  gradient: string 
}> = {
  default: { 
    icon: <InboxOutlined />, 
    gradient: 'var(--gradient-purple)' 
  },
  search: { 
    icon: <SearchOutlined />, 
    gradient: 'var(--gradient-info)' 
  },
  error: { 
    icon: <ExclamationCircleOutlined />, 
    gradient: 'var(--gradient-danger)' 
  },
};

/**
 * 统一空状态展示组件
 * 
 * 基于 Ant Design Empty 组件封装，支持多种空状态类型
 * 
 * @example
 * // 默认空状态
 * <EmptyState description="暂无数据" />
 * 
 * @example
 * // 搜索空状态，带操作按钮
 * <EmptyState 
 *   type="search" 
 *   description="未找到相关结果" 
 *   actionText="重新搜索"
 *   onAction={() => handleSearch()}
 * />
 * 
 * @example
 * // 错误空状态
 * <EmptyState 
 *   type="error" 
 *   description="加载失败，请稍后重试" 
 *   actionText="刷新"
 *   onAction={() => refresh()}
 * />
 */
const EmptyState: React.FC<EmptyStateProps> = ({ 
  description = '暂无数据', 
  actionText, 
  onAction,
  type = 'default'
}) => {
  // 获取当前类型对应的图标和渐变色配置
  const config = iconConfig[type];
  
  return (
    <div style={{ 
      padding: '40px 0', 
      animation: 'scaleIn var(--transition-normal) ease' 
    }}>
      <Empty
        // 自定义图标：使用渐变色背景圆形装饰
        image={
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: config.gradient,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '0 auto',
              fontSize: 36,
              color: '#fff',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)'
            }}
          >
            {config.icon}
          </div>
        }
        // 描述文字样式
        description={
          <span style={{ 
            color: 'var(--text-secondary)', 
            fontSize: 14 
          }}>
            {description}
          </span>
        }
      >
        {/* 操作按钮：当传入 actionText 和 onAction 时显示 */}
        {actionText && onAction && (
          <Button 
            type="primary" 
            onClick={onAction}
            style={{ 
              background: config.gradient, 
              border: 'none',
              borderRadius: 8,
              height: 36,
              paddingInline: 24
            }}
          >
            {actionText}
          </Button>
        )}
      </Empty>
    </div>
  );
};

export default EmptyState;
