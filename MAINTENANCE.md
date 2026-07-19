# 相城自住选房清单维护说明

网页仍然是一个可直接分享的单页 `index.html`，但维护内容已拆开：

- `src/app-config.js`：预算、房票折算、各维度权重、推荐分界线。
- `src/commercial-model.js`：商业事实、来源、核实日期和统一计分规则。
- `src/index.template.html`：页面样式、楼盘底库和交互逻辑。
- `scripts/build.mjs`：把上面内容重新合成一个 `index.html`。
- `scripts/test-commercial.mjs`：防止商业规则在修改后算错。

## 商业信息录入原则

1. 商场“已经开业”和“与楼盘的距离关系已确认”是两个事实，两个都成立才计分。
2. 规划、招商中、待交付商业保留在详情中，但一律计 0 分。
3. 地下直连、实际步行和 3km 范围分别记录，不能用板块印象代替具体楼盘。
4. 每条事实至少保留来源和核实日期；用户现场信息可以作为个人选房工具的高价值来源，但会明确标注。

## 更新网页

在项目目录运行：

```bash
node scripts/build.mjs
node scripts/test-commercial.mjs
```

检查通过后，提交新生成的 `index.html`。手机上的收藏、备注和自定义链接仍保存在浏览器本地，不会被网页更新覆盖。
