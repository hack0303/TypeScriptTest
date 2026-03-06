# TypeScript 原生语法测试项目
极简 TypeScript 测试环境，仅聚焦原生 TS 语法验证，无多余依赖和复杂配置。

## 项目简介
本项目提供最小化的 TypeScript 开发环境，用于快速测试 TS 原生语法（类型、接口、泛型、枚举等），配置极简，无框架/工程化冗余配置。

## 目录结构
```
TypeScriptTest/          # 项目根目录
├── node_modules/        # 依赖包目录（npm install 自动生成）
├── src/                 # TS 源码目录（存放测试代码）
│   └── test.ts          # 核心测试文件（编写原生 TS 语法）
├── dist/                # 编译输出目录（tsc 编译后自动生成）
│   └── test.js          # 编译后的 JS 文件（对应 src/test.ts）
├── package.json         # npm 项目配置文件
├── package-lock.json    # 依赖版本锁定文件（npm install 自动生成）
├── tsconfig.json        # TypeScript 核心配置文件
└── README.md            # 项目说明文档
```

## 环境要求
- Node.js (v14+)
- npm (v6+)

## 快速开始

### 1. 初始化项目
```bash
# 进入项目目录
cd /path/to/TypeScriptTest

# 初始化 npm 项目
npm init -y

# 安装核心依赖
npm install -D typescript ts-node
```

### 2. 配置 TypeScript
#### 方式1：手动创建 tsconfig.json（推荐）
在项目根目录创建 `tsconfig.json`，写入最小配置：
```json
{
  "compilerOptions": {
    "target": "ES6",                // 编译目标（支持 ES6 原生语法）
    "module": "CommonJS",           // 适配 Node 环境
    "strict": true,                 // 开启严格类型检查（核心语法检测）
    "esModuleInterop": true,        // 模块兼容
    "skipLibCheck": true,           // 跳过第三方库类型检查
    "outDir": "./dist",             // 编译输出目录
    "rootDir": "./src"              // 源码根目录
  },
  "include": ["./src/**/*"],        // 检测 src 下所有 TS 文件
  "exclude": ["node_modules"]       // 排除依赖目录
}
```

#### 方式2：通过 tsc 初始化后精简
```bash
# 生成默认配置
npx tsc --init

# 手动删除冗余配置，保留上述核心配置
```

### 3. 创建测试文件
1. 创建源码目录：
   ```bash
   mkdir src
   ```
2. 在 `src` 目录下创建 `test.ts`，写入测试代码（**避免中文编码问题**）：
   ```typescript
   // 测试 TS 原生语法
   interface Person {
     name: string;
     age: number;
     isAdmin?: boolean;
   }

   // 基础类型测试
   const str: string = "TypeScript Test";
   const num: number = 2026;
   const user: Person = { name: "test-user", age: 20 };

   // 泛型测试
   function identity<T>(arg: T): T {
     return arg;
   }

   // 输出测试结果
   console.log("基础类型测试：", str, num);
   console.log("接口测试：", user);
   console.log("泛型测试：", identity<number>(123));
   ```

### 4. 运行测试
#### 方式1：直接运行 TS 文件（推荐，无需编译）
```bash
npx ts-node src/test.ts
```

#### 方式2：编译后运行 JS 文件
```bash
# 编译 TS 到 dist 目录
npx tsc

# 运行编译后的文件
node dist/test.js
```

## 预期输出
```
基础类型测试： TypeScript Test 2026
接口测试： { name: 'test-user', age: 20 }
泛型测试： 123
```

## 常见问题解决

### 问题1：TS1490 File appears to be binary
- **原因**：PowerShell 的 `echo` 命令写入中文导致文件编码非 UTF-8
- **解决**：手动用记事本创建 `test.ts`，保存为 UTF-8 编码，优先使用英文内容

### 问题2：编译后无 dist 目录
- **原因**：编译失败（文件编码/语法错误）或 `tsconfig.json` 配置不全
- **解决**：
  1. 确保 `test.ts` 无语法/编码错误
  2. 检查 `tsconfig.json` 包含 `outDir: "./dist"` 和 `rootDir: "./src"`
  3. 重新执行编译：`npx tsc --project ./tsconfig.json`

### 问题3：MODULE_NOT_FOUND (dist/test.ts)
- **原因**：误运行 `.ts` 文件（编译后生成的是 `.js` 文件）
- **解决**：运行 `node dist/test.js`（后缀为 .js）

## 核心配置说明
| 配置项         | 作用                          |
|----------------|-------------------------------|
| `target: ES6`  | 支持 ES6+ 原生语法            |
| `strict: true` | 开启所有严格类型检查（核心）  |
| `outDir`       | 指定编译输出目录              |
| `rootDir`      | 指定源码根目录，保证目录结构  |
| `include`      | 限定 TS 编译器检测的文件范围  |

## 扩展测试
可在 `src/test.ts` 中添加任意 TS 原生语法测试：
```typescript
// 枚举测试
enum Direction { Up, Down, Left, Right }

// 类型别名测试
type ID = string | number;

// 条件类型测试
type IsString<T> = T extends string ? "yes" : "no";
type Test = IsString<string>; // "yes"
```

### 总结
1. 项目核心目录分为 `src`（源码）和 `dist`（编译产物），结构清晰无冗余；
2. `tsconfig.json` 是控制 TS 编译规则的核心，需重点关注 `rootDir`/`outDir`/`strict` 配置；
3. 测试优先使用 `ts-node` 直接运行 TS 文件，编译后需运行 `dist` 下的 `.js` 文件。