# GitHub 部署完整指南

## 📋 目录

1. [前置准备](#前置准备)
2. [本地开发](#本地开发)
3. [GitHub 仓库设置](#github-仓库设置)
4. [部署步骤](#部署步骤)
5. [自定义域名](#自定义域名)
6. [常见问题](#常见问题)

---

## 前置准备

### 需要安装的工具

1. **Git** - 版本控制

    - 下载: https://git-scm.com/
    - 验证: `git --version`

2. **Node.js** - JavaScript 运行环境

    - 下载: https://nodejs.org/ (推荐 LTS 版本)
    - 验证: `node --version` 和 `npm --version`

3. **GitHub 账号**

    - 注册: https://github.com/signup

4. **代码编辑器** (推荐)
    - VS Code: https://code.visualstudio.com/

---

## 本地开发

### 1. 项目初始化

```bash
# 进入项目目录
cd huihui-zhang-portfolio

# 安装项目依赖
npm install

# 启动开发服务器
npm start
```

访问 `http://localhost:8000` 查看项目

### 2. 项目文件结构

```
huihui-zhang-portfolio/
├── src/                          # 源代码目录
│   ├── pages/
│   │   ├── index.tsx            # 首页
│   │   └── index.less           # 首页样式
│   └── components/               # 可复用组件
│       ├── Header.tsx           # 导航栏
│       ├── Hero.tsx             # 英雄区域
│       ├── Portfolio.tsx        # 作品集
│       ├── Skills.tsx           # 技能展示
│       ├── Contact.tsx          # 联系表单
│       ├── Footer.tsx           # 页脚
│       └── *.less               # 对应的样式文件
├── .umirc.ts                    # UmiJS 配置文件
├── tsconfig.json                # TypeScript 配置
├── package.json                 # 项目依赖配置
├── .gitignore                   # Git 忽略文件
└── README.md                    # 项目说明
```

---

## GitHub 仓库设置

### 1. 创建 GitHub 仓库

**方法 A: 通过网页创建**

1. 登录 GitHub
2. 点击右上角 `+` 图标，选择 "New repository"
3. 输入仓库名称: `huihui-zhang-portfolio`
4. 选择 "Public" 让网站公开访问
5. ❌ 不要勾选 "Initialize this repository with a README"（我们已有）
6. 点击 "Create repository"

**方法 B: 使用 GitHub CLI**

```bash
# 安装 GitHub CLI (如果未安装)
# macOS: brew install gh
# 其他系统: https://cli.github.com/

# 登录 GitHub
gh auth login

# 创建仓库
gh repo create huihui-zhang-portfolio --public --source=. --remote=origin --push
```

---

## 部署步骤

### 步骤 1: 本地 Git 初始化

```bash
# 进入项目目录
cd Huihui -zhang-portfolio

# 初始化 git 仓库
git init

# 添加所有文件到 git 追踪
git add .

# 提交文件
git commit -m "Initial commit: Portfolio project"
```

### 步骤 2: 连接到远程仓库

```bash
# 添加远程仓库地址（替换 yourusername）
git remote add origin https://github.com/yourusername/huihui-zhang-portfolio.git

# 验证远程仓库
git remote -v
# 应该输出:
# origin  https://github.com/yourusername/huihui-zhang-portfolio.git (fetch)
# origin  https://github.com/yourusername/huihui-zhang-portfolio.git (push)
```

### 步骤 3: 推送到 GitHub

```bash
# 重命名主分支为 main（如果需要）
git branch -M main

# 推送代码到 GitHub
git push -u origin main

# 验证上传成功，刷新 GitHub 网页查看
```

### 步骤 4: 配置 GitHub Pages

1. **进入仓库设置**

    - 在 GitHub 仓库页面点击 "Settings"
    - 左侧菜单选择 "Pages"

2. **配置部署源**

    - Source 选择: "Deploy from a branch"
    - Branch 选择: "main"
    - Folder 选择: "/ (root)"
    - 点击 "Save"

3. **等待部署完成**
    - GitHub 会自动在 `gh-pages` 分支构建和部署
    - 通常需要 1-5 分钟
    - 看到绿色对勾 ✅ 表示成功

### 步骤 5: 访问网站

部署完成后，你的网站将在以下地址访问：

```
https://yourusername.github.io/huihui-zhang-portfolio/
```

例如：

```
https://john.github.io/huihui-zhang-portfolio/
```

---

## 后续更新

### 本地修改后同步到 GitHub

```bash
# 修改文件后，添加变更
git add .

# 提交变更
git commit -m "描述你的修改内容"

# 推送到 GitHub
git push origin main

# GitHub 会自动重新构建和部署网站
# 通常需要 1-3 分钟生效
```

---

## 自定义域名 (可选)

### 使用自己的域名

1. **获取域名**

    - 在 Godaddy、Namecheap 等服务商购买域名

2. **配置 DNS**

    - 在域名服务商的 DNS 设置中添加 A 记录：

    ```
    IP: 185.199.108.153
    IP: 185.199.109.153
    IP: 185.199.110.153
    IP: 185.199.111.153
    ```

3. **配置 GitHub Pages**
    - 进入仓库 Settings > Pages
    - 在 "Custom domain" 输入你的域名
    - 点击 "Save"
    - GitHub 会自动生成 CNAME 文件

### 验证配置

```bash
# 检查 DNS 记录是否生效
dig yourdomain.com

# 应该返回指向 GitHub 的 IP 地址
```

---

## 常见问题

### Q1: 网站无法访问

**A:**

-   确认部署状态: Settings > Pages 中查看绿色对勾
-   等待 5-10 分钟，GitHub 可能还在处理
-   尝试清空浏览器缓存: Ctrl+Shift+Delete (Windows) 或 Cmd+Shift+Delete (Mac)
-   检查网址是否正确: `https://yourusername.github.io/Huihui -zhang-portfolio/`

### Q2: 页面样式错乱或不加载

**A:**

-   检查 `.umirc.ts` 中的 `publicPath` 配置
-   确保构建后 dist 文件夹中有所有文件
-   清空浏览器缓存重新访问

### Q3: 推送到 GitHub 时提示认证失败

**A:**

-   使用 Personal Access Token 代替密码：
    ```bash
    git remote set-url origin https://[token]@github.com/yourusername/Huihui -zhang-portfolio.git
    ```
-   或者配置 SSH:

    ```bash
    # 生成 SSH 密钥
    ssh-keygen -t ed25519 -C "your_email@example.com"

    # 添加到 GitHub Settings > SSH and GPG keys

    # 使用 SSH URL
    git remote set-url origin git@github.com:yourusername/Huihui -zhang-portfolio.git
    ```

### Q4: 如何更新已发布的网站

**A:**

```bash
# 修改文件
# ... 编辑你的文件 ...

# 提交更改
git add .
git commit -m "更新描述"
git push origin main

# 网站会自动重新构建和发布（1-3 分钟）
```

### Q5: GitHub Pages 部署报错

**A:**

-   检查项目中是否有构建脚本错误
-   查看 Actions 选项卡中的部署日志
-   确保 package.json 中有正确的构建脚本

---

## 额外资源

### GitHub 相关

-   [GitHub 官方文档](https://docs.github.com/)
-   [GitHub Pages 文档](https://docs.github.com/en/pages)
-   [Git 官方教程](https://git-scm.com/book/zh/v2)

### UmiJS 相关

-   [UmiJS 官方文档](https://umijs.org/)
-   [UmiJS GitHub](https://github.com/umijs/umi)

### React 相关

-   [React 官方文档](https://react.dev/)
-   [React 中文文档](https://zh-hans.react.dev/)

---

## 获得帮助

如果遇到问题：

1. 查看上面的常见问题部分
2. 检查控制台错误信息 (F12)
3. 查看 GitHub Actions 部署日志
4. 在 GitHub Issues 提问

---

**更新日期**: 2024 年 2 月
**版本**: 1.0
