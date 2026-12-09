---
title: Git 常用命令速查
order: 10
---

# Git 常用命令速查

记录日常提交笔记、切换分支和同步 GitHub 仓库时最常用的命令。

## 1. 日常更新资料三步走

```bash
# 查看有哪些改动
git status

# 暂存所有新增和修改的资料
git add .

# 提交并填写清晰说明
git commit -m "docs(math): 新增线性代数特征值笔记"

# 推送到 GitHub（推送后会自动触发网站重新构建）
git push
```

## 2. 仓库独立配置账号（不影响全局配置）

如果电脑上需要同时维护多个 GitHub 账号，推荐只给当前仓库设置局部用户信息：

```bash
git config --local user.name "你的新用户名"
git config --local user.email "你的新邮箱@example.com"

# 检查当前仓库生效的配置
git config --local --list
```

## 3. 常用撤销与查看

| 场景 | 命令 |
| --- | --- |
| 查看简洁提交历史 | `git log --oneline -n 10` |
| 撤销工作区某个文件的未暂存修改 | `git checkout -- 文件路径` |
| 取消已 `git add` 的暂存 | `git reset HEAD 文件路径` |
| 拉取远端最新改动 | `git pull --rebase` |
