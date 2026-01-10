/**
 * macOS 应用信息工具包
 * 提供查找应用路径、读取应用信息等功能
 */

import { findAppPathByBundleId } from "./finder";
import type { AppInfo, SimpleAppInfo } from "./types";
import { COMMON_APP_BUNDLE_IDS } from "./constant";

export type { AppInfo, SimpleAppInfo };

/**
 * 通过应用名查找（内置常见名→bundleId），返回简要信息
 */
export function findAppByName(appName: string): SimpleAppInfo | null {
  const bundleId = COMMON_APP_BUNDLE_IDS[appName] || appName;
  const appPath = findAppPathByBundleId(bundleId);
  if (!appPath) return null;
  return { path: appPath, version: "" };
}

/**
 * 通过 bundleId 查找（mac 独有）
 */
export function findAppByBundleId(bundleId: string): SimpleAppInfo | null {
  const appPath = findAppPathByBundleId(bundleId);
  if (!appPath) return null;
  return { path: appPath, version: "" };
}
