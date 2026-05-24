# 项目说明

目录结构说明：
- data/：基础数据表
- algorithm/：双塔与 MLP 排序算法
- reports/：推荐输出与评估报告
- scripts/：数据清洗与检查脚本
- app/：React + Vite 前端 Demo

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
