# 项目说明

目录结构说明：
- data/：基础数据表
- algorithm/：双塔与 MLP 排序算法
- backend/：FastAPI 后端服务
- reports/：推荐输出与评估报告
- scripts/：数据清洗与检查脚本
- app/：React + Vite 前端 Demo
- archive/：历史输出与旧版报告归档

## 运行算法

建议先准备虚拟环境并安装依赖：

```bash
pip install -r requirements.txt
```

运行双塔推荐主程序：

```bash
python algorithm/twin_tower_recommendation.py
```

输出将写入 reports/。

## 运行前端

```bash
cd app
npm install
npm run dev
```

## 运行后端

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## 前后端连接说明

前端默认请求 http://127.0.0.1:8000/api/recommend。
如果后端未启动，前端会自动回退到 mock 数据。
