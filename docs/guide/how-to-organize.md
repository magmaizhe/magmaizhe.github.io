---
title: 资料整理规范与部署指南
order: 1
---

# 资料整理规范与部署指南

## 一、平时如何更新学习资料

你以后可以直接把任意形式的资料发给 AI 助手帮你整理归档：

| 你发来的资料类型 | 自动整理方式 |
| --- | --- |
| 课堂笔记 / 文本 / 聊天总结 | 整理成结构化 Markdown 笔记，自动归入 `cs` / `math` / `english` 对应目录 |
| 数学推导 / 题目照片 | 转为清晰可检索的 LaTeX 公式文档，必要时附原图 |
| PDF 讲义 / PPT / Word / 压缩包 | 存入 `docs/public/files/` 对应学科目录，并在笔记和[附件资料库](/resources/files)生成预览与下载卡片 |
| 网站 / 视频课程 / 论文链接 | 收录进[优质学习网站导航](/resources/bookmarks)或对应课程笔记 |

### 自动侧边栏规则

本站配置了自动目录扫描（`docs/.vitepress/utils/sidebar.mts`）：

- 在 `docs/cs/`、`docs/math/`、`docs/english/` 下新增 `.md` 文件，**重启或构建时侧边栏会自动收录**，不需要手动修改配置文件。
- 可以在文章顶部通过 Frontmatter 控制标题与排序：

```yaml
---
title: 自定义显示标题
order: 20
---
```

- 如果新建了自定义中文子文件夹名，可以在该文件夹里放一个 `_meta.json`：

```json
{
  "title": "操作系统",
  "order": 30,
  "collapsed": false
}
```

---

## 二、切换新 GitHub 账号并部署上线（Windows）

由于本项目尚未绑定任何 GitHub 账号，你可以干净地切换到自己的新账号再推送，不会混入旧账号的提交记录。

### 第 1 步：在新 GitHub 账号下新建仓库

1. 在浏览器用你的**新 GitHub 账号**登录 [GitHub](https://github.com/)。
2. 点击右上角 **+** → **New repository**，可见性选择 **Public**（不要勾选 Add a README file）：
   - 想用主站地址 `https://你的新用户名.github.io` → 仓库名填 `你的新用户名.github.io`
   - 想用项目子站地址 `https://你的新用户名.github.io/study-notes` → 仓库名填 `study-notes`（或任意名称）

::: tip 路径全自动适配
内置的 GitHub Actions 工作流（`.github/workflows/deploy.yml`）会自动判断仓库名是主站还是子站，并自动设置正确的 `base` 路径，**不需要你手动修改任何配置文件**。
:::

### 第 2 步：在本地切换到新账号身份

1. **清除 Windows 旧 GitHub 登录缓存**（避免推送时自动沿用旧账号）：
   - 按 `Win + S` 搜索并打开 **凭据管理器（Credential Manager）**
   - 点击 **Windows 凭据**
   - 在“普通凭据”中找到 `git:https://github.com`，展开后点击 **删除**
2. **仅对当前项目仓库设置新账号的提交身份**（不影响你电脑上其他项目）：

```powershell
git config --local user.name "你的新GitHub用户名"
git config --local user.email "你的新GitHub绑定邮箱"
```

### 第 3 步：首次提交并推送到 GitHub

在项目根目录（`c:\Users\magma\Desktop\github`）运行：

```powershell
git add .
git commit -m "init: 初始化个人学习资料库"
git remote add origin https://github.com/你的新用户名/你的仓库名.git
git push -u origin main
```

首次 `git push` 时会弹出 GitHub 登录窗口，选择**浏览器登录**并确认是你的**新账号**即可完成授权。

### 第 4 步：在 GitHub 开启 Pages 自动发布

1. 打开你新建的 GitHub 仓库页面。
2. 点击顶部 **Settings** → 左侧 **Pages**。
3. 在 **Build and deployment → Source** 下拉框中，选择 **GitHub Actions**。
4. 切换到仓库顶部 **Actions** 标签页，等待工作流跑完（约 1 分钟变成绿色 ✅），即可在 Pages 页面看到你的专属网站链接！

---

## 三、注意事项

::: warning 隐私与文件体积提醒
1. **公开可见**：GitHub 免费版的 Pages 网站为公开访问，请勿在仓库中存放密码、密钥、个人证件等隐私文件。
2. **文件大小**：单个附件建议控制在 20 MB 以内（GitHub 单文件硬限制 100 MB）；大体积视频或安装包建议存网盘后用链接卡片收纳。
:::
