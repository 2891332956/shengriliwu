# 🍑 桃李记忆树 - 项目目录结构说明

## 📁 项目根目录

```
d:\trae\rengongzhineng/
├── .next/                    # Next.js 构建输出目录（自动生成）
├── src/                      # 源代码目录（核心代码）
├── .eslintrc.json            # ESLint 配置
├── .gitignore                # Git 忽略配置
├── README.md                 # 项目说明文档
├── next-env.d.ts             # Next.js 类型声明
├── next.config.js            # Next.js 配置
├── package.json              # 项目依赖配置
├── postcss.config.js         # PostCSS 配置
├── tailwind.config.js        # Tailwind CSS 配置
└── tsconfig.json             # TypeScript 配置
```

---

## 📂 src/ - 源代码目录

### 📁 src/app/ - 应用路由页面

| 文件/目录 | 说明 |
|----------|------|
| `layout.tsx` | 全局布局组件，包含页面框架和全局样式 |
| `page.tsx` | **首页** - 展示记忆树和教师信息 |
| `globals.css` | 全局样式文件，引入 Tailwind CSS |
| `student/[id]/page.tsx` | **学生详情页** - 展示单个学生的完整信息 |
| `year/[year]/page.tsx` | **届别页面** - 展示某届学生名片墙，支持编辑届别信息 |

### 📁 src/components/ - 可复用组件

| 组件目录 | 说明 |
|---------|------|
| **Fruit/** | 果实组件（代表届别） |
| ├─ Fruit.tsx | 基础果实组件 |
| └─ YearFruit.tsx | 届别果实组件，支持拖拽和悬停效果 |
| **Leaf/** | 树叶组件 |
| └─ Leaf.tsx | 飘落的树叶动画组件 |
| **Student/** | 学生相关组件 |
| ├─ CreateStudentCard.tsx | 创建学生名片表单（四步流程） |
| ├─ EditStudentCard.tsx | 编辑学生名片表单 |
| ├─ StudentProfile.tsx | 学生档案详情展示组件 |
| └─ index.ts | 组件导出文件 |
| **TeacherInfo/** | 教师信息组件 |
| └─ TeacherInfo.tsx | 展示教师信息的卡片组件 |
| **Tree/** | 树木组件 |
| └─ MemoryTree.tsx | **核心记忆树组件** - 包含树干、树枝、树冠、果实 |
| **Year/** | 届别相关组件 |
| ├─ EditYearCard.tsx | 编辑届别信息弹窗 |
| └─ index.ts | 组件导出文件 |
| index.ts | 所有组件的统一导出入口 |

### 📁 src/data/ - 模拟数据

| 文件 | 说明 |
|------|------|
| `students.json` | 学生数据（姓名、班级、个人介绍、与老师的故事等） |
| `teacher.json` | 教师信息（老K老师 - 生物老师） |
| `years.json` | 届别数据（毕业年份、班级信息、班主任、学生人数） |

### 📁 src/services/ - 服务层（预留接口）

| 文件 | 说明 |
|------|------|
| `auth.ts` | 认证服务（登录、注册、权限验证） |
| `database.ts` | 数据库操作（CRUD） |
| `admin.ts` | 管理员功能（管理届别、审核学生等） |
| `upload.ts` | 文件上传服务（头像、照片） |
| `message.ts` | 消息通知服务 |
| `index.ts` | 服务统一导出入口 |

### 📁 src/types/ - TypeScript 类型定义

| 文件 | 说明 |
|------|------|
| `index.ts` | 全局类型定义（Student、Teacher、Year、CreateStudentFormData） |

---

## 🎯 项目架构说明

### 数据层级结构
```
教师（老K）
    └── 届别（果实）
            └── 学生（名片）
```

### 核心功能
1. **首页记忆树**：展示参天大树，果实代表届别，可拖拽移动位置
2. **届别管理**：编辑届别信息、添加新届别、查看学生名片墙
3. **学生管理**：创建/编辑学生名片、查看学生档案

### 技术栈
- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 3
- **动画**: Framer Motion
- **图标**: Lucide React

---

## 🚀 运行方式

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 启动生产服务器
npm start
```

开发服务器默认运行在 `http://localhost:3000`