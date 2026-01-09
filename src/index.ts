/**
 * macOS 应用信息工具包
 * 提供查找应用路径、读取应用信息等功能
 */
import { findAppPathByBundleId, findAppPathByName } from './finder';
import {
  getAppVersion,
  getAppDetails,
  getAppName,
  getAppBuildVersion,
  getAppBundleId,
} from './plist';
import type { AppInfo, SimpleAppInfo } from './types';

// 导出类型
export type { AppInfo, SimpleAppInfo };

// 导出查找功能
export { findAppPathByBundleId, findAppPathByName } from './finder';

// 导出 plist 读取功能
export {
  getAppVersion,
  getAppDetails,
  getAppName,
  getAppBuildVersion,
  getAppBundleId,
};

/**
 * 根据 bundleId 获取应用的完整信息
 * @param bundleId 应用的 bundleId
 * @returns 包含路径和版本的对象，如果未找到则返回 null
 */
export function getAppInfo(bundleId: string): SimpleAppInfo | null {
  const appPath = findAppPathByBundleId(bundleId);
  if (!appPath) {
    return null;
  }

  const version = getAppVersion(appPath);
  return {
    path: appPath,
    version,
  };
}

/**
 * 根据 bundleId 获取应用的详细信息
 * @param bundleId 应用的 bundleId
 * @returns 完整的应用信息对象，如果未找到则返回 null
 */
export function getAppFullInfo(bundleId: string): AppInfo | null {
  const appPath = findAppPathByBundleId(bundleId);
  if (!appPath) {
    return null;
  }

  return getAppDetails(appPath, bundleId);
}

/** 根据应用名称获取应用的完整信息
 * @param appName 应用的名称
 * @returns 完整的应用信息对象，如果未找到则返回 null
 */
export function getAppFullInfoByName(appName: string): AppInfo | null {
  const appPath = findAppPathByName(appName);
  if (!appPath) {
    return null;
  }
  return getAppDetails(appPath);
}

/** 根据应用名称获取应用的简单信息
 * @param appName 应用的名称
 * @returns 简单的应用信息对象，如果未找到则返回 null
 */
export function getAppInfoByName(appName: string): SimpleAppInfo | null {
  const appPath = findAppPathByName(appName);
  if (!appPath) {
    return null;
  }
  const version = getAppVersion(appPath);
  return {
    path: appPath,
    version,
  };
}
