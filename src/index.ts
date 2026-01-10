/**
 * appi - 跨平台应用信息工具包
 * 支持 macOS 和 Windows 平台
 *
 * @example
 * // 导入 macOS 模块
 * import * as mac from 'appi/mac';
 *
 * // 导入 Windows 模块
 * import * as win from 'appi/win';
 *
 * // 或者导入全部
 * import { mac, win } from 'appi';
 */

import * as mac from "./mac";
import * as win from "./win";

export const platform = process.platform;
export const isMac = process.platform === "darwin";
export const isWin = process.platform === "win32";

/**
 * 跨平台应用名查找（自动分平台）
 */
export function findAppByName(appName: string) {
  if (isMac) return mac.findAppByName(appName);
  if (isWin) return win.findAppByName(appName);
  return null;
}

// 细分 API 仍可通过 import { mac, win } from 'appi' 获取
export { mac, win };
