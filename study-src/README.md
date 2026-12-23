# 学习专题与网站地图

在仓库根目录运行 `node study-src/build.mjs`，使用 Node 22，无需安装依赖。
在 lessons.mjs 维护选题、补充练习及 basePages，保留已发布的 slug。
learn 目录由脚本管理，删除选题会移除对应生成页，改网址前请先配置重定向。
每次生成会检查重复标题、描述、路径和内部专题链接。
修改选题、相关数据、模板或生成结果并推送到 main 后，GitHub Actions 会重新生成页面与 sitemap.xml，有差异时自动提交。也可手动运行 Refresh learning pages and sitemap。
新增类别或更换数据源时同步更新工作流的 paths 和 sparse-checkout。发布前请审核新增题目，确认有权公开教学内容。
