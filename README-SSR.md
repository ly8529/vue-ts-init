# Vue 3 + TypeScript + SSR 项目

这是一个完整的服务端渲染（SSR）项目，基于 Vue 3、TypeScript、Vite 构建，支持多语言、状态管理和路由。

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的超集，提供类型安全
- **Vite** - 下一代前端构建工具
- **Vue Router** - Vue.js 官方路由管理器
- **Pinia** - Vue 的状态管理库
- **Vue I18n** - Vue.js 国际化插件
- **Express** - Node.js Web 应用框架
- **ESLint + Prettier** - 代码质量和格式化工具
- **Sass** - CSS 预处理器
- **Tailwind CSS** - 实用优先的 CSS 框架

## 项目结构

```
├── src/
│   ├── entry-client.ts      # 客户端入口
│   ├── entry-server.ts      # 服务端入口
│   ├── main.ts              # 应用主入口
│   ├── App.vue              # 根组件
│   ├── components/          # 组件目录
│   ├── pages/               # 页面组件
│   ├── router/              # 路由配置
│   ├── stores/              # 状态管理
│   ├── global/              # 全局配置
│   │   └── i18n/           # 多语言配置
│   ├── service/             # API 服务
│   └── utils/               # 工具函数
├── server.js                # Express 服务器
├── vite.config.ts           # Vite 配置
├── vite.config.ssr.ts       # SSR 专用配置
└── package.json
```

## 功能特性

### 🚀 SSR 支持
- 服务端渲染，提升首屏加载速度
- 客户端水合，保持交互性
- SEO 友好

### 🌍 多语言支持
- 支持中文和英文
- 服务端和客户端语言同步
- 自动检测浏览器语言

### 📦 状态管理
- 基于 Pinia 的状态管理
- SSR 状态同步
- 数据预取支持

### 🛣️ 路由管理
- Vue Router 4
- 服务端路由支持
- 路由懒加载

### 🎨 样式支持
- Sass 预处理器
- Tailwind CSS 工具类
- 响应式设计

## 开发命令

### 安装依赖
```bash
pnpm install
```

### 开发模式
```bash
# 客户端开发
pnpm dev

# SSR 开发
pnpm dev:ssr
```

### 构建
```bash
# 构建客户端
pnpm build:client

# 构建服务端
pnpm build:server

# 构建完整 SSR 应用
pnpm build:ssr
```

### 预览
```bash
pnpm preview
```

## 开发指南

### 添加新页面
1. 在 `src/pages/` 目录下创建 Vue 组件
2. 在 `src/router/index.ts` 中添加路由配置
3. 页面会自动支持 SSR

### 添加多语言
1. 在 `src/global/i18n/` 目录下添加语言文件
2. 在 `src/global/i18n/index.ts` 中注册新语言
3. 使用 `useI18n()` 或 `$t()` 函数

### 状态管理
1. 在 `src/stores/` 目录下创建 store
2. 使用 `useStore()` 在组件中访问状态
3. 支持 SSR 数据预取

### API 请求
1. 在 `src/service/` 目录下配置 API
2. 支持服务端和客户端请求
3. 自动处理请求拦截和响应

## 部署

### 构建生产版本
```bash
pnpm build:ssr
```

### 启动生产服务器
```bash
NODE_ENV=production node server.js
```

## 注意事项

1. **服务端渲染限制**: 某些浏览器 API 在服务端不可用，需要使用 `typeof window !== 'undefined'` 检查
2. **状态同步**: 确保服务端和客户端的状态保持一致
3. **样式处理**: 服务端渲染时样式需要特殊处理
4. **路由同步**: 确保服务端和客户端路由状态同步

## 故障排除

### 常见问题
1. **水合不匹配**: 检查服务端和客户端渲染的一致性
2. **样式丢失**: 确保样式文件正确导入
3. **路由问题**: 检查路由配置和导航守卫

### 调试技巧
1. 使用浏览器开发者工具查看网络请求
2. 检查控制台错误信息
3. 使用 Vue DevTools 调试组件状态

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 许可证

MIT License
