# 攀岩日记 V1.0（HTML + Firebase）

## 快速开始

1. 在 Firebase 控制台创建项目，开启：
   - Authentication（Email/Password）
   - Cloud Firestore（生产/测试模式按需）
2. 打开 `app.js`，将 `firebaseConfig` 替换为你的真实配置。
3. 本地启动静态服务（示例）：
   - `python3 -m http.server 5173`
4. 访问 `http://localhost:5173`。

## Firestore 数据路径

- `users/{uid}/climbs/{climbId}`

字段结构与产品文档一致，包含 `date/gym/routeName/climbType/gradeSystem/gradeValue/status/attempts/beta/note/createdAt`。

## 部署

- 可直接部署到 Vercel 或 GitHub Pages（静态站点）。
- 已包含 `manifest.json` 与 `sw.js`，支持基础离线缓存与添加到主屏幕。

## 注意事项

- 当前 `icons/icon-192.png` 与 `icons/icon-512.png` 为占位图标，正式上线前请替换为真实图标资源。
- 如需限制数据安全，请在 Firebase 控制台配置 Firestore 安全规则（仅允许用户访问自己的 `users/{uid}` 子树）。
