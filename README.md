# 桃李记忆树 (Memory Tree)

一个温暖治愈的教师纪念网站，以"树"为核心意象，展现"桃李满天下"的情感表达。

## 项目简介

**三层结构**：
- 第一层：教师（树）
- 第二层：毕业届别（果实）
- 第三层：学生名片（届别页面中的卡片）

点击果实可查看该届所有学生的名片，点击名片可查看学生详情。

## 技术栈

- **框架**: Next.js 15
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **部署**: Vercel
- **数据**: 本地 JSON 文件

## 目录结构

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页（记忆树）
│   ├── layout.tsx         # 根布局
│   ├── globals.css        # 全局样式
│   ├── year/[year]/       # 届别页面路由
│   │   └── page.tsx       # 名片墙
│   └── student/[id]/      # 学生页面路由
│       └── page.tsx       # 学生详情页
├── components/            # React 组件
│   ├── Tree/
│   │   └── MemoryTree.tsx # 记忆树主组件
│   ├── Fruit/
│   │   ├── Fruit.tsx      # 果实组件（旧）
│   │   └── YearFruit.tsx  # 届别果实组件
│   ├── Leaf/
│   │   └── Leaf.tsx       # 树叶动画组件
│   ├── TeacherInfo/
│   │   └── TeacherInfo.tsx # 教师信息组件
│   └── index.ts           # 组件导出
├── data/                  # 数据文件
│   ├── teacher.json       # 教师数据
│   ├── years.json         # 届别数据
│   └── students.json      # 学生数据
├── services/              # 预留服务接口
│   ├── auth.ts           # 登录系统接口
│   ├── database.ts       # 数据库接口
│   ├── admin.ts          # 管理员接口
│   ├── message.ts        # 留言系统接口
│   ├── upload.ts         # 图片上传接口
│   └── index.ts          # 服务导出
├── types/                 # TypeScript 类型定义
│   └── index.ts
└── public/                # 静态资源
    ├── teacher/           # 教师头像
    └── students/         # 学生头像
```

## 页面层级

```
首页 /
  ↓ 点击果实
届别页面 /year/[year]
  ↓ 点击名片
学生页面 /student/[id]
```

## 数据格式

### 教师数据 (teacher.json)

```json
{
  "name": "李明华",
  "avatar": "/teacher/avatar.jpg",
  "title": "语文教师",
  "blessing": "感谢您一路以来的教导与陪伴",
  "motto": "桃李不言，下自成蹊"
}
```

### 届别数据 (years.json)

```json
[
  {
    "id": "2025",
    "name": "2025届",
    "studentCount": 35,
    "description": "高三一班",
    "classInfo": "高三1班",
    "headTeacher": "王老师",
    "message": "愿你们前程似锦，未来可期！"
  }
]
```

### 学生数据 (students.json)

```json
[
  {
    "id": "zhangsan",
    "year": "2025",
    "name": "张三",
    "nickname": "小张",
    "avatar": "/students/zhangsan.jpg",
    "intro": "热爱编程与篮球",
    "class": "高三1班",
    "message": "感谢老师的教导",
    "memory": "最难忘的一次班会",
    "motto": "知行合一",
    "dream": "希望成为一名工程师",
    "photos": []
  }
]
```

## 功能特性

### 首页
- 大型记忆树动画展示
- 教师信息展示在树干中央
- 果实代表毕业届别（显示年份和学生人数）
- 飘落的树叶动画效果
- 云朵漂浮动画
- 果实悬停显示届别简介
- 点击果实进入届别页面

### 届别页面
- 届别信息卡片（班级、班主任、人数、寄语）
- 学生名片墙设计
- 卡片显示头像、姓名、昵称、一句话介绍
- 点击名片进入学生详情页

### 学生页面
- 温暖简洁的个人纪念卡
- 展示学生基本信息
- 给老师的话
- 最难忘的一件事
- 人生格言
- 梦想与未来
- 照片展示（预留）

### 响应式设计
- 完美适配手机、平板、电脑

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm run start
```

## 自定义数据

1. 编辑 `src/data/teacher.json` 修改教师信息
2. 编辑 `src/data/years.json` 添加届别信息
3. 编辑 `src/data/students.json` 添加学生信息
4. 将头像图片放入 `public/teacher/` 和 `public/students/` 目录

## 预留扩展接口

项目已预留以下接口，便于后续升级：

1. **登录系统接口** (`src/services/auth.ts`)
   - 用户登录/登出
   - 身份验证
   - 学生自行注册

2. **数据库接口** (`src/services/database.ts`)
   - 学生数据 CRUD
   - 教师数据管理
   - 数据库同步

3. **管理员接口** (`src/services/admin.ts`)
   - 用户管理
   - 内容审核
   - 统计数据

4. **留言系统接口** (`src/services/message.ts`)
   - 留言发布
   - 点赞回复

5. **图片上传接口** (`src/services/upload.ts`)
   - 图片上传
   - 图片处理
   - 学生编辑名片

## 部署到 Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

## 许可证

MIT