# 开发指南

## 当前状态

由于 Node.js 版本兼容性问题，SSR 开发服务器暂时无法正常运行。项目已经配置了完整的 SSR 功能，但需要以下环境：

### 推荐环境
- Node.js 18+ 
- 兼容的依赖版本

### 当前可用的开发方式

#### 1. 客户端开发模式
```bash
npm run dev
```
这将启动标准的 Vite 开发服务器，支持热重载和所有 Vue 3 功能。

#### 2. 构建生产版本
```bash
npm run build
```
构建客户端资源。

## SSR 功能说明

项目已经完整配置了 SSR 功能：

### ✅ 已配置的功能
- **服务端渲染**: `src/entry-server.ts` 和 `src/entry-client.ts`
- **多语言支持**: 中英文切换，SSR 兼容
- **状态管理**: Pinia 状态管理，支持 SSR 同步
- **路由管理**: Vue Router 4，支持服务端路由
- **Express 服务器**: `server.mjs` 和 `server-dev.mjs`
- **构建配置**: 客户端和服务端构建配置

### 🔧 如何启用 SSR

1. **升级 Node.js 到 18+**
2. **重新安装依赖**:
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   npm install
   ```
3. **启动 SSR 开发服务器**:
   ```bash
   npm run dev:ssr
   ```

### 📁 项目结构
```
src/
├── entry-client.ts      # 客户端入口
├── entry-server.ts      # 服务端入口
├── main.ts              # 应用主入口
├── App.vue              # 根组件
├── components/          # 组件目录
├── pages/               # 页面组件
├── router/              # 路由配置
├── stores/              # 状态管理
├── global/              # 全局配置
│   └── i18n/           # 多语言配置
├── service/             # API 服务
└── utils/               # 工具函数
```

### 🚀 功能特性

- **服务端渲染**: 提升首屏加载速度和 SEO
- **多语言支持**: 中英文切换，SSR 兼容
- **状态管理**: Pinia 状态管理，支持 SSR 同步
- **路由管理**: Vue Router 4，支持服务端路由
- **现代化工具链**: Vite + TypeScript + ESLint + Prettier

## 故障排除

### 常见问题

1. **Node.js 版本过低**
   - 升级到 Node.js 18+
   - 重新安装依赖

2. **依赖版本冲突**
   - 删除 `node_modules` 和锁文件
   - 重新安装依赖

3. **Vite 版本不兼容**
   - 检查 Vite 版本
   - 可能需要降级到兼容版本

### 临时解决方案

如果 SSR 开发服务器无法启动，可以：

1. 使用 `npm run dev` 进行客户端开发
2. 使用 `npm run build` 构建生产版本
3. 手动测试 SSR 功能

## 下一步

1. 升级 Node.js 到 18+
2. 重新安装依赖
3. 启动 SSR 开发服务器
4. 开始开发您的应用

项目已经完整配置了所有 SSR 功能，只需要解决环境兼容性问题即可正常使用！
