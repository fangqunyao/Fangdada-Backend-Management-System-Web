import { useEffect } from "react";
import {
  Navigate,
  Outlet,
  useLocation,
  useRouteLoaderData,
} from "react-router-dom";
import { Layout } from "antd";
import { useStore } from "../store";
import styles from "./index.module.css";
import NavHeader from "./header";
import { Footer } from "./footer";
import SiderMenu from "./menu";
import TabsNavigation from "./tabs";

const { Sider } = Layout;

const pathToLabelMap: Record<string, string> = {
  "/dashboard": "仪表盘",
  "/userList": "用户管理",
  "/deptList": "部门管理",
  "/roleList": "角色管理",
  "/menuList": "菜单管理",
  "/postList": "岗位管理",
  "/home": "首页",
  "/profile": "个人信息",
};

type LayoutLoaderData = {
  menuListPath?: string[];
  permissionLoadFailed?: boolean;
};

export default function LayoutComponent() {
  const { collapsed, addTab } = useStore();
  const location = useLocation();
  const currentPath = location.pathname;
  const data = useRouteLoaderData("layout") as LayoutLoaderData | undefined;
  const staticMenuPaths = ["/dashboard", "/home", "/profile", "/403"];
  const menuListPath = data?.menuListPath ?? [];
  const permissionLoadFailed = data?.permissionLoadFailed ?? false;

  useEffect(() => {
    const label = pathToLabelMap[currentPath];

    if (!label) {
      return;
    }

    addTab({
      label,
      key: currentPath,
      closable: true,
    });
  }, [currentPath, addTab]);

  if (
    permissionLoadFailed &&
    !menuListPath.includes(currentPath) &&
    !staticMenuPaths.includes(currentPath)
  ) {
    return <Navigate to="/home" replace />;
  }

  if (
    !permissionLoadFailed &&
    !menuListPath.includes(currentPath) &&
    !staticMenuPaths.includes(currentPath)
  ) {
    return <Navigate to="/403" replace />;
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        collapsedWidth={80}
      >
        <SiderMenu />
      </Sider>
      <Layout>
        <NavHeader />
        <TabsNavigation />
        <div className={styles.content}>
          <div className={styles.wrapper}>
            <Outlet />
          </div>
        </div>
        <Footer />
      </Layout>
    </Layout>
  );
}
