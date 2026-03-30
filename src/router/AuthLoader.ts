import { message } from "antd";
import api from "@/api";
import storage from "@/utils/storage";
import { getMenuPaths } from "@/utils";
import { useStore, type MenuItem } from "@/store";

const PERMISSION_CACHE_KEY = "permission-cache";

type PermissionLoaderResult = {
  menuListPath: string[];
  menus: MenuItem[];
  buttonList: string[];
  permissionLoadFailed: boolean;
  usedCache: boolean;
};

type PermissionResponse = {
  menus?: MenuItem[];
  permissions?: string[];
};

function applyPermissionState(menus: MenuItem[], buttonList: string[]) {
  const { setMenus, setButtonList } = useStore.getState();
  setMenus(menus);
  setButtonList(buttonList);
}

function buildPermissionResult(
  menus: MenuItem[],
  buttonList: string[],
  permissionLoadFailed: boolean,
  usedCache: boolean
): PermissionLoaderResult {
  return {
    menuListPath: getMenuPaths(menus),
    menus,
    buttonList,
    permissionLoadFailed,
    usedCache,
  };
}

export default async function AuthLoader(): Promise<PermissionLoaderResult> {
  try {
    const res = (await api.getPermissions()) as PermissionResponse;
    const menus = Array.isArray(res?.menus) ? res.menus : [];
    const buttonList = Array.isArray(res?.permissions) ? res.permissions : [];
    const result = buildPermissionResult(menus, buttonList, false, false);

    applyPermissionState(menus, buttonList);
    storage.setItem(PERMISSION_CACHE_KEY, result);

    return result;
  } catch (error) {
    console.error("Failed to load permissions:", error);

    const cached = storage.getItem(PERMISSION_CACHE_KEY) as
      | PermissionLoaderResult
      | null;

    if (
      cached &&
      Array.isArray(cached.menus) &&
      Array.isArray(cached.buttonList) &&
      Array.isArray(cached.menuListPath)
    ) {
      applyPermissionState(cached.menus, cached.buttonList);
      message.warning("权限接口暂时不可用，已使用本地缓存权限。");

      return {
        ...cached,
        permissionLoadFailed: true,
        usedCache: true,
      };
    }

    applyPermissionState([], []);
    message.warning("权限接口暂时不可用，已为你切换到基础页面。");

    return buildPermissionResult([], [], true, false);
  }
}
