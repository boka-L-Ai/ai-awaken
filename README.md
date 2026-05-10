# 🧠 AI觉醒派 - 智能模板创作平台

一个完整的在线模板网站，支持用户注册、登录、个人中心等功能。

---

## 🚀 快速开始

想要快速上线？看这里：

- **[快速开始.md](file:///e:/许龙的个人日记/zhishiku/快速开始.md)** - 5分钟内完成部署！⭐推荐
- **[部署指南.md](file:///e:/许龙的个人日记/zhishiku/部署指南.md)** - 详细完整的部署教程

---

## ✨ 功能特点

### 👤 用户系统
- ✅ 用户注册（用户名、邮箱、密码）
- ✅ 用户登录（JWT Token认证）
- ✅ 个人中心（项目管理、收藏管理）
- ✅ 安全的密码加密（bcrypt）
- ✅ 会话管理

### 📋 模板系统
- ✅ 20+精选模板
- ✅ 6大分类（商务办公、科技互联网、教育培训等）
- ✅ 模板搜索
- ✅ 分类筛选
- ✅ 模板收藏

### 🎨 前端功能
- ✅ 响应式设计（桌面/平板/手机）
- ✅ 流畅动画效果
- ✅ 实时搜索
- ✅ 用户状态管理

---

## 💻 本地运行

### 快速启动（Windows）

双击项目文件夹里的 **[启动.bat](file:///e:/许龙的个人日记/zhishiku/启动.bat)** 文件！

### 手动启动

1. **安装Node.js**
   - 下载：https://nodejs.org（选择LTS版本）

2. **安装依赖**
```bash
npm install
```

3. **初始化数据库**
```bash
npm run init-db
```

4. **启动服务器**
```bash
npm start
```

5. **访问网站**
   - 浏览器打开：http://localhost:3000

### 演示账户
- 邮箱：`demo@example.com`
- 密码：`demo123`

---

## 📁 项目结构

```
├── public/                    # 前端页面
│   ├── index.html             # 首页
│   ├── templates.html         # 模板库
│   ├── detail.html           # 模板详情
│   ├── login.html            # 登录页
│   ├── register.html          # 注册页
│   ├── dashboard.html         # 个人中心
│   └── styles.css             # 样式文件
├── server/                    # 后端服务器
│   ├── index.js              # 服务器入口
│   ├── database/
│   │   └── init.js           # 数据库初始化
│   └── routes/
│       ├── auth.js           # 认证API
│       ├── templates.js       # 模板API
│       └── users.js          # 用户API
├── package.json              # 项目配置
├── vercel.json               # Vercel部署配置
├── railway.json              # Railway部署配置
└── .gitignore               # Git忽略文件
```

---

## 🛠️ 技术栈

### 后端
- **Express.js** - Web框架
- **SQLite** - 数据库（better-sqlite3）
- **bcryptjs** - 密码加密
- **jsonwebtoken** - JWT认证
- **cors** - 跨域支持

### 前端
- **原生HTML/CSS/JS** - 无框架依赖
- **Fetch API** - 网络请求
- **LocalStorage** - 本地存储
- **CSS3** - 动画和响应式

---

## 📡 API 接口

### 认证接口

#### 注册
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "用户名",
  "email": "邮箱@example.com",
  "password": "密码（至少6位）"
}
```

#### 登录
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "邮箱@example.com",
  "password": "密码"
}
```

响应：
```json
{
  "message": "登录成功",
  "token": "jwt-token",
  "user": {
    "id": 1,
    "username": "用户名",
    "email": "邮箱@example.com"
  }
}
```

#### 获取当前用户
```
GET /api/auth/me
Authorization: Bearer <token>
```

### 模板接口

#### 获取所有模板
```
GET /api/templates
GET /api/templates?category=business
GET /api/templates?search=商务
```

#### 获取单个模板
```
GET /api/templates/:id
```

#### 获取分类统计
```
GET /api/templates/stats/categories
```

### 用户接口（需登录）

#### 获取收藏
```
GET /api/users/favorites
Authorization: Bearer <token>
```

#### 添加收藏
```
POST /api/users/favorites/:templateId
Authorization: Bearer <token>
```

#### 获取项目
```
GET /api/users/projects
Authorization: Bearer <token>
```

#### 创建项目
```
POST /api/users/projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "项目名称",
  "content": "项目描述"
}
```

---

## 🔐 安全说明

1. **密码加密**：使用bcrypt加密存储
2. **Token认证**：JWT token，过期时间7天
3. **输入验证**：后端验证所有输入
4. **CORS配置**：仅允许配置的域名

⚠️ 生产环境请：
- 修改 `.env` 中的 `JWT_SECRET`
- 配置正确的 `PORT`
- 启用 HTTPS

---

## 📱 移动端适配

网站完全支持移动端：
- 响应式网格布局
- 触摸友好的按钮
- 自适应字体大小
- 移动端优化导航

---

## 🎨 自定义模板

在 [server/database/init.js](file:///e:/许龙的个人日记/zhishiku/server/database/init.js) 中修改 `templates` 数组：

```javascript
const templates = [
    ['模板标题', '描述', '图片URL', '分类', '标签1,标签2,标签3', 是否精选],
    // 添加更多...
];
```

重新运行 `npm run init-db` 更新数据。

---

## ❓ 常见问题

### Q: 数据库初始化失败？
A: 确保有写入权限，或手动创建 `server/database` 目录。

### Q: 端口被占用？
A: 修改 `.env` 中的 `PORT` 为其他端口（如 8080）。

### Q: 如何重置数据库？
A: 删除 `server/database/zhishiku.db`，重新运行 `npm run init-db`。

### Q: 忘记密码怎么办？
A: 目前版本未提供密码找回功能，可使用演示账户登录。

---

## 📝 开发指南

### 添加新页面
1. 在 `public/` 创建HTML文件
2. 引用 `styles.css`
3. 添加导航链接

### 添加新API
1. 在 `server/routes/` 创建路由文件
2. 在 `server/index.js` 引入路由
3. 编写API处理函数

### 修改样式
编辑 `public/styles.css`，所有样式使用CSS变量，易于统一修改。

---

## 🎯 下一步开发建议

1. **邮件验证** - 注册时发送验证邮件
2. **密码重置** - 邮件找回密码
3. **头像上传** - 用户头像功能
4. **社交登录** - 微信、GitHub登录
5. **模板创建** - 用户自定义模板
6. **实时协作** - 多用户实时编辑
7. **导出功能** - 导出PNG/PDF

---

## 📄 许可证

MIT License - 可自由使用和修改

---

## 🤝 贡献

欢迎提交Issue和Pull Request！

---

🎉 **感谢使用 AI觉醒派！**

有问题？先看 [快速开始.md](file:///e:/许龙的个人日记/zhishiku/快速开始.md) 或 [部署指南.md](file:///e:/许龙的个人日记/zhishiku/部署指南.md)！
