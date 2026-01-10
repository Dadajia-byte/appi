// 常见 Windows 应用名到注册表路径的映射
export const COMMON_APP_REGISTRY_PATHS: Record<string, string> = {
  QQ: "HKCU\\Software\\Tencent\\QQ",
  微信: "HKCU\\Software\\Tencent\\WeChat",
  // 可根据需要扩展
};
