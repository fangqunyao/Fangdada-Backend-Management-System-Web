import React from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

/**
 * 页面级加载组件的属性接口
 */
interface PageLoadingProps {
  /** 加载提示文字，默认为"加载中..." */
  tip?: string;
  /** 是否全屏显示，默认为false */
  fullscreen?: boolean;
  /** 是否显示加载状态，默认为true */
  loading?: boolean;
  /** 子组件，内联模式下使用 */
  children?: React.ReactNode;
}

/**
 * 页面级加载组件
 * 
 * 基于 Ant Design Spin 组件封装，支持全屏遮罩和内联两种模式
 * 
 * @example
 * // 全屏加载
 * <PageLoading fullscreen loading={isLoading} tip="数据加载中..." />
 * 
 * @example
 * // 内联加载（包裹内容）
 * <PageLoading loading={isLoading}>
 *   <Table dataSource={data} />
 * </PageLoading>
 */
const PageLoading: React.FC<PageLoadingProps> = ({ 
  tip = '加载中...', 
  fullscreen = false, 
  loading = true,
  children 
}) => {
  // 使用主题渐变色作为加载图标颜色
  const antIcon = (
    <LoadingOutlined 
      style={{ 
        fontSize: 36, 
        color: 'var(--gradient-primary)' 
      }} 
      spin 
    />
  );
  
  // 全屏模式：居中显示，半透明遮罩背景
  if (fullscreen) {
    return loading ? (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'rgba(255, 255, 255, 0.7)',
          zIndex: 9999,
          animation: 'fadeIn var(--transition-normal) ease'
        }}
      >
        <Spin indicator={antIcon} tip={tip} size="large" />
      </div>
    ) : null;
  }

  // 内联模式：作为容器包裹子组件
  return (
    <Spin indicator={antIcon} spinning={loading} tip={tip}>
      {children}
    </Spin>
  );
};

export default PageLoading;
