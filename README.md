# 怎么吃-AI智能助手 🤖💊

> 基于AI大模型的药品智能助手微信小程序，为用户提供专业、个性化的用药指导。

## 📖 项目简介

帮助用户快速获取药品使用信息，包括用途、服用方法、副作用搭配建议和使用禁忌等。通过AI技术分析药品信息，提供结构化的用药指南。

## ✨ 核心功能

- **🔍 智能搜索**：输入药品名称或缩写，AI自动分析
- **📷 扫码识别**：扫描药品包装条码快速查询
- **🎤 语音输入**：支持语音识别药品名称
- **📊 结构化展示**：清晰展示药品用途、用法、副作用等信息
- **🔊 语音播放**：支持语音朗读，方便老年人使用
- **📋 历史记录**：自动保存查询历史，支持收藏管理
- **⚙️ 个性化设置**：语速、音量等自定义配置

## 🛠️ 技术栈

### 前端
- 微信小程序原生框架
- WXML/WXSS/JavaScript

### 后端
- Node.js + Express
- MongoDB（数据存储）
- Redis（缓存）
- 千问大模型API（AI分析）

## 📁 项目结构

```
weixinmini/
├── backend/                 # 后端服务
│   ├── config/              # 配置文件
│   ├── controllers/         # 业务逻辑控制器
│   ├── middlewares/         # 中间件
│   ├── models/              # 数据库模型
│   ├── routes/              # API路由
│   ├── services/            # 服务层（AI调用等）
│   ├── utils/               # 工具函数
│   ├── .env                 # 环境变量
│   ├── app.js               # 应用入口
│   └── server.js            # 服务器启动
├── frontend/                # 微信小程序前端
│   ├── components/          # 自定义组件
│   ├── images/              # 图片资源
│   ├── pages/               # 页面文件
│   ├── services/            # 服务层
│   ├── utils/               # 工具函数
│   ├── app.js               # 应用入口
│   ├── app.json             # 应用配置
│   └── app.wxss             # 全局样式
└── 文档/                    # 项目设计文档
```

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0
- MongoDB >= 5.0
- Redis >= 6.0
- 微信开发者工具

### 安装步骤

#### 1. 克隆项目

```bash
git clone https://github.com/chen-Aurora/weixinmini.git
cd weixinmini
```

#### 2. 后端配置

```bash
cd backend
npm install

# 配置环境变量
# 编辑 .env 文件，填入你的千问大模型API密钥
```

**.env 配置示例**：

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/medicine-assistant
REDIS_HOST=localhost
REDIS_PORT=6379
AI_API_KEY=your_api_key_here
AI_API_URL=https://dashscope.aliyuncs.com/compatible-mode/v1
AI_MODEL=qwen-plus
```

#### 3. 启动后端服务

```bash
npm start
# 或开发模式
npm run dev
```

#### 4. 前端配置

1. 打开**微信开发者工具**
2. 导入 `frontend/` 目录
3. 修改 `app.js` 中的 `serverUrl` 为你的后端地址
4. 编译运行

## 📡 API 接口

| 接口 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 药品分析 | POST | `/api/medicine/analyze` | AI分析药品信息 |
| 获取历史 | GET | `/api/history` | 获取用户历史记录 |
| 删除历史 | DELETE | `/api/history` | 删除单条历史 |
| 清空历史 | DELETE | `/api/history/clear` | 清空所有历史 |
| 切换收藏 | POST | `/api/favorite/toggle` | 收藏/取消收藏 |
| 获取收藏 | GET | `/api/favorite/list` | 获取收藏列表 |

### 请求示例

```json
// POST /api/medicine/analyze
{
  "medicineName": "阿莫西林"
}
```

### 响应示例

```json
{
  "code": 200,
  "message": "成功",
  "data": {
    "medicine": {
      "name": "阿莫西林",
      "purpose": "...",
      "dosage": "...",
      "sideEffects": "...",
      "搭配建议": "...",
      "contraindications": "..."
    }
  }
}
```

## 📸 界面预览

> TODO: 添加小程序截图

## 📝 开发文档

详细的设计文档请参考：

- [产品设计文档](产品设计文档.md)
- [软件架构文档](软件架构文档.md)
- [开发流程文档](开发流程文档.md)

## 🔧 开发指南

### 添加新功能

```bash
# 创建功能分支
git checkout -b feature/新功能名称

# 开发完成后提交
git add .
git commit -m "feat: 添加新功能"
git push origin feature/新功能名称
```

### 提交规范

- `feat`: 新功能
- `fix`: 修复bug
- `docs`: 文档更新
- `style`: 代码格式修改
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具变动

## ⚠️ 注意事项

1. **环境变量安全**：`.env` 文件包含敏感信息，不要提交到代码库
2. **真机调试**：需要将 `serverUrl` 改为局域网IP地址
3. **API密钥**：需要在阿里云百炼平台申请千问大模型API密钥
4. **防火墙设置**：确保端口3000未被占用且防火墙已放行

## 📄 许可证

MIT License

## 🤝 联系方式

如有问题或建议，请提交 Issue 或 Pull Request。
