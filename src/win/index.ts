/**
 * Windows 应用信息工具包
 * 提供通过注册表查找 Windows 上已安装应用的功能
 */

import { findWinApps } from "./finder";
import type { AppInfo } from "./types";
import { COMMON_APP_REGISTRY_PATHS } from "./constant";

export type { AppInfo };

/**
 * 通过应用名查找（内置常见名→注册表路径），返回简要信息
 */
export function findAppByName(appName: string): AppInfo | null {
  const regPath = COMMON_APP_REGISTRY_PATHS[appName] || appName;
  const apps = findWinApps([regPath]);
  return apps.length > 0 ? apps[0] : null;
}

/**
 * 通过注册表路径查找（win 独有）
 */
export function findAppByRegistryPath(regPath: string): AppInfo | null {
  const apps = findWinApps([regPath]);
  return apps.length > 0 ? apps[0] : null;
}
