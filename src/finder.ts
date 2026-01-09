import { execSync } from 'child_process';
import { COMMON_APP_BUNDLE_IDS } from './constant';

/**
 * 根据bundleId查找app路径
 * 使用 mdfind 命令查询 Spotlight 索引
 * @param bundleId 应用的 bundleId
 * @returns 应用的路径，如果未找到则返回 null
 */
export function findAppPathByBundleId(bundleId: string): string | null {
  try {
    // 使用 mdfind 查找应用
    const result = execSync(
      `mdfind "kMDItemCFBundleIdentifier == '${bundleId}'"`,
      { encoding: 'utf-8', timeout: 5000 },
    ).trim();

    if (result) {
      // 返回第一个匹配的路径
      return result.split('\n')[0];
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * 根据应用名称查找app路径
 * @param appName 应用的名称
 * @returns 应用的路径，如果未找到则返回 null
 */
export function findAppPathByName(appName: string): string | null {
  try {
    const bundleId = COMMON_APP_BUNDLE_IDS[appName];
    if (!bundleId) {
      return null;
    }
    return findAppPathByBundleId(bundleId);
  } catch {
    return null;
  }
}

