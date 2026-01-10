/**
 * Windows 应用信息接口
 */
export interface AppInfo {
  /** Bundle ID */
  bid: string;
  /** 应用版本 */
  appVersion: string;
  /** 应用安装路径 */
  bundlePath: string;
}
