---
title: 附件资料库（PDF / PPT / 课件）
order: 10
---

# 附件资料库

本页用于集中索引上传到站点的 **PDF、PPT、Word、图片、压缩包** 等附件文件。

::: info 文件存放约定
- 计算机相关附件放在 `docs/public/files/cs/`
- 数学与理工附件放在 `docs/public/files/math/`
- 工程制图附件放在 `docs/public/files/drawing/`
- 英语学习附件放在 `docs/public/files/english/`
- 单文件建议控制在 **20 MB 以内**（GitHub 仓库单文件上限 100 MB，超大视频或安装包建议存网盘后在这里放外链卡片）。
:::

## 如何在笔记中展示附件

以后你把 PDF、PPT 或图片发给我后，我会把文件放入 `docs/public/files/` 对应目录，并在相关笔记和本页中用内置组件展示：

### 1. 附件下载 / 预览卡片（`<FileCard>`）

```markdown
<FileCard
  title="线性代数第一章讲义.pdf"
  href="/files/math/linalg-ch1.pdf"
  type="pdf"
  tag="线性代数"
  size="2.4 MB"
  desc="矩阵运算、初等变换与逆矩阵重点整理"
/>
```

### 2. 页内嵌入式 PDF 阅读器（`<PdfViewer>`）

```markdown
<PdfViewer
  src="/files/math/linalg-ch1.pdf"
  title="线性代数第一章讲义"
  height="680px"
/>
```

---

## 已归档附件列表

> 目前资料库刚初始化完成，后续收到你的第一批文件后，这里会自动按**计算机 / 数学理工 / 英语外语**分类列出所有可预览与下载的资料。
