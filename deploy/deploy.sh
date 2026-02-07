#!/bin/bash

# 阿里云 ECS 部署脚本 - organic-portfolio
# 使用方法: ./deploy.sh

set -e

echo "========================================="
echo "  开始部署 organic-portfolio 到阿里云"
echo "========================================="

# 配置变量
APP_DIR="/var/www/organic-portfolio"
APP_NAME="organic-portfolio"
PM2_NAME="portfolio"

# 颜色输出
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}[1/5] 拉取最新代码...${NC}"
cd $APP_DIR
git pull origin main

echo -e "${YELLOW}[2/5] 安装依赖...${NC}"
npm ci --production=false

echo -e "${YELLOW}[3/5] 构建项目...${NC}"
npm run build

echo -e "${YELLOW}[4/5] 重启 PM2 服务...${NC}"
pm2 reload $PM2_NAME || pm2 start ecosystem.config.cjs

echo -e "${YELLOW}[5/5] 保存 PM2 配置...${NC}"
pm2 save

echo -e "${GREEN}=========================================${NC}"
echo -e "${GREEN}  部署完成！${NC}"
echo -e "${GREEN}========================================="
echo ""
echo "查看日志: pm2 logs $PM2_NAME"
echo "查看状态: pm2 status"
