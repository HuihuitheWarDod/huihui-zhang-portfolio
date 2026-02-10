# 恒谷设计作品集 (Huihui Zhang Portfolio)

一个使用 UmiJS 和 React 构建的现代化个人设计作品集网站。

![Portfolio Preview](https://via.placeholder.com/1200x600?text=Huihui +zhang+Portfolio)

## 🎨 功能特性

-   ✨ 现代化的设计和交互
-   📱 完全响应式设计（PC、平板、手机）
-   🎯 作品展示画廊
-   💼 技能与专长展示
-   📧 联系表单
-   🚀 快速加载和高性能
-   🔍 SEO 友好
-   📊 动画和过渡效果

## 🛠 技术栈

-   **框架**: UmiJS 4.x
-   **UI**: React 18.x
-   **样式**: Less
-   **字体**: Google Fonts (Poppins, Playfair Display)
-   **动画**: CSS3 Animations
-   **部署**: GitHub Pages

## 📦 项目结构

```
huihui-zhang-portfolio/
├── src/
│   ├── pages/
│   │   └── index.tsx           # 首页
│   ├── components/
│   │   ├── Header.tsx          # 导航栏
│   │   ├── Hero.tsx            # 英雄区域
│   │   ├── Portfolio.tsx       # 作品集
│   │   ├── Skills.tsx          # 技能展示
│   │   ├── Contact.tsx         # 联系表单
│   │   └── Footer.tsx          # 页脚
│   └── styles/
│       └── *.less              # 样式文件
├── .umirc.ts                   # UmiJS 配置
├── tsconfig.json               # TypeScript 配置
├── package.json                # 项目依赖
└── README.md                   # 本文件
```

## 🚀 快速开始

### 前提条件

-   Node.js 14.0 或更高版本
-   npm 6.0 或 yarn 1.22.0 或更高版本

### 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/huihui-zhang-portfolio.git
cd huihui-zhang-portfolio

# 安装依赖
npm install
```

### 开发

```bash
# 启动开发服务器
npm start

# 浏览器访问：http://localhost:8000
```

### 构建

```bash
# 构建生产版本
npm run build

# 输出文件在 dist/ 目录
```

### 预览

```bash
# 预览构建后的项目
npm run preview
```

## 🌐 部署到 GitHub Pages

### 步骤 1: 创建 GitHub 仓库

1. 访问 [GitHub](https://github.com/new)
2. 创建新仓库，名称为 `Huihui -zhang-portfolio`（或自定义名称）
3. 选择 "Public" 以便托管网站
4. 点击 "Create repository"

### 步骤 2: 配置项目

在项目根目录的 `.umirc.ts` 中配置 publicPath：

```typescript
// 如果仓库名称是 huihui-zhang-portfolio
publicPath: '/huihui-zhang-portfolio/',
```

### 步骤 3: 初始化 Git 并推送

```bash
# 初始化 git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 添加远程仓库
git remote add origin https://github.com/yourusername/huihui-zhang-portfolio.git

# 推送到 main 分支
git branch -M main
git push -u origin main
```

### 步骤 4: 构建并部署

```bash
# 构建 GitHub Pages 版本
npm run build:ghpages

# 创建 gh-pages 分支（可选，如果使用自动化部署）
```

### 步骤 5: 配置 GitHub Pages

1. 进入 GitHub 仓库
2. 点击 "Settings"
3. 在左侧菜单中找到 "Pages"
4. 在 "Source" 下拉菜单中选择：
    - Branch: `main`
    - Folder: `/root` (如果 dist 在根目录)
    - 或者 Branch: `gh-pages` (如果自动化部署)
5. 点击 "Save"

### 步骤 6: 获取网站链接

几分钟后，GitHub 会为你生成一个网址：

```
https://yourusername.github.io/huihui-zhang-portfolio/
```

## 📝 自定义内容

### 修改个人信息

编辑 `src/components/Hero.tsx` 中的个人介绍

### 更换作品

编辑 `src/components/Portfolio.tsx` 中的 portfolioItems 数组

### 调整技能

编辑 `src/components/Skills.tsx` 中的 skillCategories 数组

### 修改联系方式

编辑 `src/components/Contact.tsx` 中的社交链接

## 🎨 主题色自定义

所有颜色都可以在相应的 `.less` 文件中修改。主色采用渐变：

```less
background: linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%);
```

## 📱 响应式断点

-   **Desktop**: 1024px 以上
-   **Tablet**: 768px - 1023px
-   **Mobile**: 767px 以下

## 🔗 相关链接

-   [UmiJS 文档](https://umijs.org/)
-   [React 文档](https://react.dev/)
-   [GitHub Pages 文档](https://docs.github.com/en/pages)

## 📄 许可证

MIT License - 查看 [LICENSE](LICENSE) 文件了解详情

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## ✨ 作者

**Huihui Zhang**

-   GitHub: [@yourusername](https://github.com/yourusername)
-   Email: hello@example.com

## 🙏 致谢

感谢 UmiJS 和 React 社区的优秀工具和文档支持。

---

**更新日期**: 2024 年 2 月

如有任何问题，欢迎联系我！

# sample-reels
# huihui-zhang-portfolio
