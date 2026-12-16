# workday-radar

A tiny web tool that counts working days in a date range.

一个网页版的工作日计算器：输入一段日期，算出中间有几个工作日、几个周末。# workday-radar

一个网页版的工作日计算器：选两个日期，算出中间有几个工作日、几个周末。

**在线试用：https://loong040421.github.io/workday-radar/**

![截图](screenshot.png)

## 怎么用

1. 选开始日期
2. 选结束日期
3. 点「算一下」

## 怎么做的

纯 HTML + CSS + JavaScript，没有框架、没有第三方库。核心是一段不到 30 行的循环：从开始日期起一天一天往后走，跳过周六周日，直到越过结束日期。

## 文件

- `index.html` — 页面结构
- `style.css` — 样式
- `app.js` — 计算逻辑