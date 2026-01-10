import type { AppInfo } from "./types";

// Bundle ID 到注册表路径的映射
const REGISTRY_PATH_MAP: Record<string, string> = {
  "com.tencent.wechat": "HKCU\\Software\\Tencent\\WeChat",
  "com.tencent.qq": "HKCU\\Software\\Tencent\\QQ",
  // 根据需要添加更多映射...
};

interface RegistryValue {
  value: string;
  type: string;
}

/**
 * 动态 require 函数，用于运行时加载模块
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const dynamicRequire = (
  typeof require !== "undefined"
    ? require
    : (mod: string) => {
        throw new Error(`Cannot require ${mod} in ESM context`);
      }
) as NodeRequire;

/**
 * 读取 Windows 注册表值
 */
function getRegistryValue(keyPath: string, valueName: string): string | null {
  try {
    // 使用 regedit 或 winreg 包读取注册表
    // 这里先使用 regedit 包
    const regedit = dynamicRequire("regedit");

    const result = regedit.listSync([keyPath]);
    const values = result[keyPath]?.values;

    if (values.valueName) {
      return (values[valueName] as RegistryValue).value;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * 检查注册表路径是否存在
 */
function registryKeyExists(keyPath: string): boolean {
  try {
    const regedit = dynamicRequire("regedit");
    const result = regedit.listSync([keyPath]);
    return !!result[keyPath] && !result[keyPath].error;
  } catch {
    return false;
  }
}

/**
 * 查找 Windows 上已安装的应用
 */
export function findWinApps(bids: string[]): AppInfo[] {
  const result: AppInfo[] = [];

  for (const bundleId of bids) {
    const regPath = REGISTRY_PATH_MAP[bundleId];

    if (!regPath) {
      continue;
    }

    if (registryKeyExists(regPath)) {
      const version = getRegistryValue(regPath, "Version") || "";
      const installPath = getRegistryValue(regPath, "InstallPath") || "";

      result.push({
        bid: bundleId,
        appVersion: version,
        bundlePath: installPath,
      });
    }
  }

  return result;
}
