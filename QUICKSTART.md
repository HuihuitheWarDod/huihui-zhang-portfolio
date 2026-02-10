# 🚀 快速启动指南 (5 分钟上手)

## 📌 你现在拥有什么？

一个完整的、生产级别的个人作品集网站，包含：

-   ✅ 现代化的首页设计
-   ✅ 作品展示区域
-   ✅ 技能展示页面
-   ✅ 联系表单
-   ✅ 完全响应式设计
-   ✅ 动画和交互效果
-   ✅ 可直接部署到 GitHub Pages

## ⚡ 5 分钟快速开始

### 1️⃣ 本地运行 (2 分钟)

```bash
# 进入项目目录
cd huihui-zhang-portfolio

# 安装依赖（首次需要，约1分钟）
npm install

# 启动开发服务器
npm start

# 浏览器自动打开 http://localhost:8000
```

### 2️⃣ 修改个人信息 (2 分钟)

**修改首页内容** - 编辑 `src/components/Hero.tsx`：

```tsx
<h1 className={styles.title}>
  <span className={styles.hello}>你好，我是</span>
  <span className={styles.name}>你的名字</span>  {/* 改这里 */}
</h1>
<p className={styles.subtitle}>
  你的职位描述 | 你的专长  {/* 改这里 */}
</p>
```

**修改作品集** - 编辑 `src/components/Portfolio.tsx`：

```tsx
const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: '你的作品标题',      {/* 改这里 */}
    category: '类别',           {/* 改这里 */}
    description: '作品描述',    {/* 改这里 */}
    image: '🎨'                {/* 改这里 - 改成 emoji */}
  },
  // ... 更多作品
];
```

**修改技能信息** - 编辑 `src/components/Skills.tsx`：

```tsx
const skillCategories: SkillCategory[] = [
  {
    title: '你的技能类别',      {/* 改这里 */}
    description: '描述',
    skills: [
      { name: '技能名称', level: 90 },  {/* 改这里 */}
    ]
  }
];
```

### 3️⃣ 构建项目 (1 分钟)

```bash
# 创建生产版本
npm run build

# 输出文件在 dist/ 目录中
```

## 🌐 部署到 GitHub (5 分钟)

### 📋 准备工作

1. ✅ 有 GitHub 账号吗？[注册免费账号](https://github.com/signup)
2. ✅ 安装了 Git 吗？[下载 Git](https://git-scm.com/)
3. ✅ 修改好个人信息了吗？

### 部署步骤

#### 步骤 1️⃣: 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角 `+` 图标 → "New repository"
3. 输入仓库名: `Huihui -zhang-portfolio`
4. 选择 "Public" ✅
5. 点击 "Create repository"

#### 步骤 2️⃣: 上传代码

在项目目录打开终端，运行：

```bash
# 初始化 git（首次）
git init
git add .
git commit -m "Initial commit"

# 添加远程仓库（替换 yourusername 为你的 GitHub 用户名）
git remote add origin https://github.com/yourusername/huihui-zhang-portfolio.git
git branch -M main
git push -u origin main
```

#### 步骤 3️⃣: 启用 GitHub Pages

1. 进入 GitHub 仓库页面
2. 点击 "Settings" → "Pages"
3. Source 选择: "Deploy from a branch"
4. Branch 选择: "main"
5. Folder 选择: "/ (root)"
6. 点击 "Save" ✅

#### 步骤 4️⃣: 等待部署完成

#### 步骤 5️⃣: 访问网站

```
https://yourusername.github.io/huihui-zhang-portfolio/
```

例如：

```
https://john.github.io/Huihui -zhang-portfolio/
```

🎉 完成！你的个人作品集网站已上线！

## 📝 后续更新

修改文件后，将更新部署到 GitHub：

```bash
# 提交更改
git add .
git commit -m "更新描述"

# 推送到 GitHub（网站会自动更新，需要1-3分钟）
git push origin main
```

## 🛠 项目文件说明

```
Huihui -zhang-portfolio/
├── src/
│   ├── pages/
│   │   └── index.tsx              # 首页 - 修改这里
│   └── components/
│       ├── Hero.tsx               # 英雄区域 - 修改个人信息
│       ├── Portfolio.tsx          # 作品集 - 修改作品
│       ├── Skills.tsx             # 技能 - 修改技能
│       ├── Contact.tsx            # 联系表单
│       ├── Header.tsx             # 导航栏
│       └── Footer.tsx             # 页脚
├── .umirc.ts                      # 配置文件
├── package.json                   # 项目依赖
└── README.md                      # 完整文档
```

## 🎨 自定义样式

所有样式都在 `.less` 文件中，主要颜色变量：

```less
// 主色 (红色渐变)
#ff6b6b  // 主红色
#ff8787  // 浅红色

// 文字色
#333    // 深灰色
#666    // 灰色
#999    // 浅灰色
```

修改这些颜色可以改变整个网站的主题色。

## 📚 更多文档

-   [UmiJS 文档](https://umijs.org/)
-   [React 文档](https://react.dev/)
-   [GitHub Pages 文档](https://docs.github.com/en/pages)

## 🆘 常见问题速查

| 问题         | 解决方案                                       |
| ------------ | ---------------------------------------------- |
| 网站无法访问 | 确认 GitHub Pages 设置正确，等待 5-10 分钟     |
| 页面样式错乱 | 清除浏览器缓存 (Ctrl+Shift+Delete)             |
| 推送失败     | 检查 GitHub 用户名/密码，或使用 Personal Token |
| 本地运行报错 | 运行 `npm install` 重新安装依赖                |

## ✨ 功能特性一览

## 🚀 下一步建议

1. ✅ 修改个人信息（Hero、Portfolio、Skills）
2. ✅ 部署到 GitHub Pages
3. ⭐ 分享给朋友和同事
4. 🎯 添加更多作品示例
5. 📧 测试联系表单
6. 🌐 (可选) 购买自定义域名
7. 📊 (可选) 添加分析追踪代码

## 💬 获得帮助

**版本**: 1.0  
**最后更新**: 2024 年 2 月

祝你的作品集网站访问量爆增! 🚀✨
