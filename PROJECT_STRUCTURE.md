# Project Structure

```
Sancai/
  algorithm/
    mlp_ranker_model.pt
    twin_tower_model.pt
    twin_tower_recommendation.py
  app/
    index.html
    package.json
    vite.config.js
    src/
      App.jsx
      main.jsx
      components/
      data/
      pages/
      services/
      styles/
      utils/
  backend/
    main.py
    recommender_service.py
    schemas.py
    requirements.txt
    README.md
  data/
    标签字典表_最终检查版.csv
    饮品成分表_最终检查版.csv
    饮品方案表_最终检查版.csv
    用户输入表_最终检查版.csv
  reports/
    推荐记录表_双塔_MLP排序版.csv
    推荐记录表_双塔_MLP排序版.xlsx
    双塔训练样本.csv
    MLP排序训练样本.csv
    双塔_MLP排序评估报告.txt
  scripts/
    process_final_check.py
    process_four_tables.py
  archive/
    old_outputs/
    old_reports/
    old_scripts/
  README.md
  requirements.txt
```

Notes:
- .venv/ stays in the root and is not moved.
- app/node_modules is ignored via .gitignore and not moved.
