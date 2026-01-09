# appi

macOS 应用信息工具包 - 查找应用路径、读取应用版本等信息

## 功能特性

- 🔍 根据 bundleId 查找应用路径（使用 Spotlight 索引）
- 📦 读取应用的 Info.plist 文件获取详细信息
- 📱 获取应用名称、版本、构建版本、图标路径等
- 🚀 简单易用的 API
- 💪 完整的 TypeScript 类型支持

## 安装

```bash
npm install appi
# 或
pnpm add appi
# 或
yarn add appi
```

## 使用方法

### 查找应用路径

```typescript
import { findAppPathByBundleId } from 'appi';

const appPath = findAppPathByBundleId('com.apple.Safari');
console.log(appPath); // /Applications/Safari.app
```

### 获取应用版本

```typescript
import { getAppVersion } from 'appi';

const version = getAppVersion('/Applications/Safari.app');
console.log(version); // 17.0
```

### 获取完整应用信息

```typescript
import { getAppInfo, getAppFullInfo } from 'appi';

// 获取简单信息（路径和版本）
const info = getAppInfo('com.apple.Safari');
if (info) {
  console.log(info.path);    // /Applications/Safari.app
  console.log(info.version); // 17.0
}

// 获取详细信息（包含名称、图标、可执行文件等）
const fullInfo = getAppFullInfo('com.apple.Safari');
if (fullInfo) {
  console.log(fullInfo.name);          // Safari
  console.log(fullInfo.displayName);   // Safari
  console.log(fullInfo.version);       // 17.0
  console.log(fullInfo.buildVersion);  // 18617.1.17.11.6
  console.log(fullInfo.iconFullPath);  // /Applications/Safari.app/Contents/Resources/...
  console.log(fullInfo.executablePath); // /Applications/Safari.app/Contents/MacOS/Safari
}
```

### 获取特定信息

```typescript
import {
  getAppName,
  getAppVersion,
  getAppBuildVersion,
  getAppBundleId,
  getAppDetails,
} from 'appi';

const appPath = '/Applications/Safari.app';

// 获取应用名称
const name = getAppName(appPath);

// 获取版本
const version = getAppVersion(appPath);

// 获取构建版本
const buildVersion = getAppBuildVersion(appPath);

// 获取 Bundle ID
const bundleId = getAppBundleId(appPath);

// 获取所有详细信息
const details = getAppDetails(appPath);
```

## API

### 查找应用

#### `findAppPathByBundleId(bundleId: string): string | null`

根据 bundleId 查找应用路径。

**参数：**
- `bundleId` - 应用的 bundle identifier（如 `com.apple.Safari`）

**返回：**
- 应用的路径，如果未找到则返回 `null`

### 读取应用信息

#### `getAppVersion(appPath: string): string`

读取应用的 Info.plist 文件，获取应用版本。

**参数：**
- `appPath` - 应用的路径（如 `/Applications/Safari.app`）

**返回：**
- 应用版本字符串，如果读取失败则返回空字符串

#### `getAppName(appPath: string): string`

获取应用名称（优先返回显示名称）。

**参数：**
- `appPath` - 应用的路径

**返回：**
- 应用名称字符串

#### `getAppBuildVersion(appPath: string): string`

获取应用构建版本。

**参数：**
- `appPath` - 应用的路径

**返回：**
- 构建版本字符串

#### `getAppBundleId(appPath: string): string`

获取应用的 Bundle ID。

**参数：**
- `appPath` - 应用的路径

**返回：**
- Bundle ID 字符串

#### `getAppDetails(appPath: string, bundleId?: string): AppInfo | null`

获取应用的完整详细信息。

**参数：**
- `appPath` - 应用的路径
- `bundleId` - 应用的 bundleId（可选，如果不提供则从 plist 读取）

**返回：**
- `AppInfo` 对象，包含以下字段：
  - `path` - 应用路径
  - `bundleId` - Bundle ID
  - `name` - 应用名称
  - `displayName` - 显示名称
  - `version` - 应用版本
  - `buildVersion` - 构建版本
  - `iconPath` - 图标路径（相对于应用包）
  - `iconFullPath` - 完整图标路径（如果存在）
  - `executablePath` - 可执行文件路径（如果存在）
  - `executableName` - 可执行文件名
  - `minimumSystemVersion` - 最低支持的系统版本
  - `category` - 应用类别

### 便捷函数

#### `getAppInfo(bundleId: string): SimpleAppInfo | null`

根据 bundleId 获取应用的简单信息（路径和版本）。

**参数：**
- `bundleId` - 应用的 bundle identifier

**返回：**
- 包含 `path` 和 `version` 的对象，如果未找到则返回 `null`

#### `getAppFullInfo(bundleId: string): AppInfo | null`

根据 bundleId 获取应用的完整详细信息。

**参数：**
- `bundleId` - 应用的 bundle identifier

**返回：**
- `AppInfo` 对象，如果未找到则返回 `null`

### 类型定义

```typescript
interface AppInfo {
  path: string;
  bundleId: string;
  name: string;
  displayName: string;
  version: string;
  buildVersion: string;
  iconPath: string;
  iconFullPath: string | null;
  executablePath: string | null;
  executableName: string;
  minimumSystemVersion: string;
  category: string;
}

interface SimpleAppInfo {
  path: string;
  version: string;
}
```

## 系统要求

- macOS（使用 Spotlight 索引）
- Node.js >= 20.19。0

## 开发

```bash
# 安装依赖
pnpm install

# 构建
pnpm build

# 开发模式（如果使用 Vite）
pnpm dev
```

## 许可证

MIT

