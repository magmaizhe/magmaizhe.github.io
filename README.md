# Study Hub — 个人学习资料库

基于 **VitePress + GitHub Actions + GitHub Pages** 搭建的个人学习资料与知识库网站，预置了以下板块：

- 💻 **计算机 / 编程开发**（`docs/cs/`）
- 📐 **数学 / 理工科基础**（`docs/math/`，原生支持 LaTeX / MathJax 公式）
- 📏 **工程制图 / 机械制图**（`docs/drawing/`，含螺纹画法、国标标记与习题精讲）
- 📖 **英语 / 外语学习**（`docs/english/`）
- 🗂️ **资料附件与网站导航**（`docs/resources/` & `docs/public/files/`，内置 `<FileCard>` 与 `<PdfViewer>`）

## 本地运行与预览

```powershell
# 安装依赖（首次）
npm install

# 启动本地开发预览（支持热更新）
npm run dev

# 构建生产静态站点
npm run build

# 预览构建产物
npm run preview
```

## 切换 GitHub 账号与部署步骤

完整图文步骤见站内文档 [`docs/guide/how-to-organize.md`](./docs/guide/how-to-organize.md)：

1. 用新 GitHub 账号新建 Public 仓库（`<新用户名>.github.io` 或任意仓库名如 `study-notes`）。
2. 在 Windows「凭据管理器 → Windows 凭据」删除旧的 `git:https://github.com` 缓存，并在本仓库执行：
   ```powershell
   git config --local user.name "你的新GitHub用户名"
   git config --local user.email "你的新GitHub邮箱"
   ```
3. 提交并推送：
   ```powershell
   git add .
   git commit -m "init: 初始化个人学习资料库"
   git remote add origin https://github.com/你的新用户名/你的仓库名.git
   git push -u origin main
   ```
4. 在 GitHub 仓库进入 **Settings → Pages → Source** 选择 **GitHub Actions**，等待约 1 分钟即可上线访问。
