/**
 * 应用信息接口
 */
export interface AppInfo {
  /** 应用路径 */
  path: string;
  /** Bundle ID */
  bundleId: string;
  /** 应用名称 */
  name: string;
  /** 显示名称 */
  displayName: string;
  /** 应用版本 */
  version: string;
  /** 构建版本 */
  buildVersion: string;
  /** 图标路径（相对于应用包） */
  iconPath: string;
  /** 完整图标路径 */
  iconFullPath: string | null;
  /** 应用可执行文件路径 */
  executablePath: string | null;
  /** 应用可执行文件名 */
  executableName: string;
  /** 最低支持的系统版本 */
  minimumSystemVersion: string;
  /** 应用类别 */
  category: string;
}

/**
 * 简化的应用信息接口
 */
export interface SimpleAppInfo {
  /** 应用路径 */
  path: string;
  /** 应用版本 */
  version: string;
}

