import * as fs from "fs";
import * as path from "path";
import * as plist from "plist";
import type { AppInfo } from "./types";

/**
 * 读取应用的 Info.plist 文件
 * @param appPath 应用的路径
 * @returns 解析后的 plist 对象
 */
function readPlist(appPath: string): Record<string, unknown> | null {
  try {
    const plistPath = path.join(appPath, "Contents", "Info.plist");
    if (!fs.existsSync(plistPath)) {
      return null;
    }
    const plistContent = fs.readFileSync(plistPath, "utf-8");
    return plist.parse(plistContent) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * 读取应用的 Info.plist 文件，获取应用版本
 * @param appPath 应用的路径
 * @returns 应用版本
 */
export function getAppVersion(appPath: string): string {
  const parsed = readPlist(appPath);
  if (!parsed) {
    return "";
  }
  return (parsed.CFBundleShortVersionString as string) || "";
}

/**
 * 获取应用的完整信息
 * @param appPath 应用的路径
 * @param bundleId 应用的 bundleId（可选，如果不提供则从 plist 读取）
 * @returns 应用信息对象
 */
export function getAppDetails(
  appPath: string,
  bundleId?: string
): AppInfo | null {
  const parsed = readPlist(appPath);
  if (!parsed) {
    return null;
  }

  const resolvedBundleId =
    bundleId || (parsed.CFBundleIdentifier as string) || "";
  const name = (parsed.CFBundleName as string) || "";
  const displayName = (parsed.CFBundleDisplayName as string) || name;
  const version = (parsed.CFBundleShortVersionString as string) || "";
  const buildVersion = (parsed.CFBundleVersion as string) || "";
  const executableName = (parsed.CFBundleExecutable as string) || "";
  const minimumSystemVersion = (parsed.LSMinimumSystemVersion as string) || "";
  const category = (parsed.LSApplicationCategoryType as string) || "";

  // 获取图标路径
  let iconPath = "";
  if (parsed.CFBundleIconFile) {
    iconPath = parsed.CFBundleIconFile as string;
    // 如果没有扩展名，添加 .icns
    if (!iconPath.includes(".")) {
      iconPath += ".icns";
    }
  } else if (
    parsed.CFBundleIconFiles &&
    Array.isArray(parsed.CFBundleIconFiles)
  ) {
    // 使用第一个图标文件
    iconPath = (parsed.CFBundleIconFiles[0] as string) || "";
  }

  // 构建完整路径
  const iconFullPath = iconPath
    ? path.join(appPath, "Contents", "Resources", iconPath)
    : null;
  const executablePath = executableName
    ? path.join(appPath, "Contents", "MacOS", executableName)
    : null;

  return {
    path: appPath,
    bundleId: resolvedBundleId,
    name,
    displayName,
    version,
    buildVersion,
    iconPath,
    iconFullPath:
      iconFullPath && fs.existsSync(iconFullPath) ? iconFullPath : null,
    executablePath:
      executablePath && fs.existsSync(executablePath) ? executablePath : null,
    executableName,
    minimumSystemVersion,
    category,
  };
}

/**
 * 获取应用名称
 * @param appPath 应用的路径
 * @returns 应用名称
 */
export function getAppName(appPath: string): string {
  const parsed = readPlist(appPath);
  if (!parsed) {
    return "";
  }
  return (
    (parsed.CFBundleDisplayName as string) ||
    (parsed.CFBundleName as string) ||
    ""
  );
}

/**
 * 获取应用构建版本
 * @param appPath 应用的路径
 * @returns 构建版本
 */
export function getAppBuildVersion(appPath: string): string {
  const parsed = readPlist(appPath);
  if (!parsed) {
    return "";
  }
  return (parsed.CFBundleVersion as string) || "";
}

/**
 * 获取应用的 Bundle ID
 * @param appPath 应用的路径
 * @returns Bundle ID
 */
export function getAppBundleId(appPath: string): string {
  const parsed = readPlist(appPath);
  if (!parsed) {
    return "";
  }
  return (parsed.CFBundleIdentifier as string) || "";
}
