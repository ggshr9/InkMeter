#!/bin/bash

clear
echo "╔════════════════════════════════════════════════════╗"
echo "║   InkMeter - 完整 Prescene 风格站点 🎉            ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""
echo "📊 完整站点已就绪:"
echo "  • 首页: 纯黑白 Prescene 风格"
echo "  • 定价页: 3 档定价 + 企业版"
echo "  • 功能页: 3 步流程 + 功能标签云"
echo "  • FAQ 页: Accordion 折叠问答"
echo ""
echo "🎨 设计特点:"
echo "  ✅ 纯黑白色彩系统（完全移除渐变）"
echo "  ✅ Border-based 卡片设计"
echo "  ✅ 统一导航系统"
echo "  ✅ Marquee 滚动 + 3 层堆叠效果"
echo "  ✅ 5 星用户评价"
echo ""
echo "🚀 正在启动本地服务器..."
echo ""
cd docs
python3 -m http.server 8080 &
SERVER_PID=$!
echo ""
echo "✅ 服务器已启动！"
echo ""
echo "📱 访问地址:"
echo "   首页: http://localhost:8080/index.html"
echo "   定价: http://localhost:8080/pricing.html"
echo "   功能: http://localhost:8080/features.html"
echo "   FAQ:  http://localhost:8080/faq.html"
echo ""
echo "💡 提示:"
echo "   • 按 Ctrl+C 停止服务器"
echo "   • 查看完整文档: cat PRESCENE_REDESIGN_COMPLETE.md"
echo ""
echo "════════════════════════════════════════════════════"
echo ""

wait $SERVER_PID
