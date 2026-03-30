import { Button, Result } from "antd";
import {
  isRouteErrorResponse,
  useNavigate,
  useRouteError,
} from "react-router-dom";

export default function RouteErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "页面加载失败";

  const subTitle = isRouteErrorResponse(error)
    ? "请求没有成功完成，你可以返回首页或重新登录后再试。"
    : "系统刚刚遇到了一点问题，你可以先回到首页继续使用。";

  return (
    <Result
      status="error"
      title={title}
      subTitle={subTitle}
      extra={[
        <Button key="home" type="primary" onClick={() => navigate("/home")}>
          返回首页
        </Button>,
        <Button key="login" onClick={() => navigate("/login")}>
          去登录页
        </Button>,
        <Button key="reload" onClick={() => window.location.reload()}>
          重新加载
        </Button>,
      ]}
    />
  );
}
