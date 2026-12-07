/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 仪表盘：ECharts 图表数据全部来自 /api/admin/stat/overview 接口
 */
if (zhou_adminGuard()) {
  document.getElementById('zhou_layout').innerHTML = zhou_adminSide('index') + `
    <main class="zhou_admin_main">
      ${zhou_adminHead('仪表盘')}
      <div class="zhou_admin_cards" id="zhou_cards"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px">
        <div class="zhou_admin_panel"><h3>各栏目视频数量</h3><div class="zhou_chart" id="zhou_chart_cate"></div></div>
        <div class="zhou_admin_panel"><h3>播放量 TOP 6</h3><div class="zhou_chart" id="zhou_chart_top"></div></div>
      </div>
      <div class="zhou_admin_panel"><h3>近 7 日内容更新趋势</h3><div class="zhou_chart" id="zhou_chart_trend" style="height:220px"></div></div>
    </main>`;

  (async () => {
    const zhou_res = await zhou_get('/api/admin/stat/overview');
    if (zhou_res.code !== 0) { alert(zhou_res.message); return; }
    const zhou_data = zhou_res.data;
    console.log('[zhou_dashboard_data]', zhou_data);

    document.getElementById('zhou_cards').innerHTML = `
      <div class="zhou_admin_card"><div class="zhou_num">${zhou_data.cards.video}</div><div class="zhou_label">视频总数</div></div>
      <div class="zhou_admin_card"><div class="zhou_num">${zhou_data.cards.user}</div><div class="zhou_label">注册用户</div></div>
      <div class="zhou_admin_card"><div class="zhou_num">${zhou_data.cards.comment}</div><div class="zhou_label">评论数量</div></div>
      <div class="zhou_admin_card"><div class="zhou_num">${zhou_data.cards.favorite}</div><div class="zhou_label">收藏数量</div></div>`;

    // 图表 1：栏目分布（饼图）
    echarts.init(document.getElementById('zhou_chart_cate')).setOption({
      tooltip: { trigger: 'item' },
      color: ['#21c7ff', '#4a9eff', '#7b6cff', '#ff6b9d', '#ffc857', '#4ecdc4', '#ff8f52', '#8899aa'],
      series: [{ type: 'pie', radius: '62%', center: ['50%', '48%'],
        data: zhou_data.byCategory, label: { formatter: '{b}: {c}', fontSize: 12 } }]
    });
    // 图表 2：播放量 TOP（柱状图）
    echarts.init(document.getElementById('zhou_chart_top')).setOption({
      tooltip: { trigger: 'axis' }, grid: { left: 110, right: 30, top: 20, bottom: 30 },
      xAxis: { type: 'value', splitLine: { lineStyle: { color: '#f0f0f0' } } },
      yAxis: { type: 'category', data: zhou_data.topVideos.map(v => v.name).reverse(), axisLabel: { fontSize: 12 } },
      series: [{ type: 'bar', data: zhou_data.topVideos.map(v => v.value).reverse(),
        itemStyle: { color: '#21c7ff', borderRadius: [0, 4, 4, 0] }, barWidth: 16 }]
    });
    // 图表 3：更新趋势（折线图）
    echarts.init(document.getElementById('zhou_chart_trend')).setOption({
      tooltip: { trigger: 'axis' }, grid: { left: 40, right: 40, top: 20, bottom: 30 },
      xAxis: { type: 'category', data: zhou_data.trend.map(t => t.day) },
      yAxis: { type: 'value', minInterval: 1, splitLine: { lineStyle: { color: '#f0f0f0' } } },
      series: [{ type: 'line', smooth: true, data: zhou_data.trend.map(t => t.value),
        areaStyle: { color: 'rgba(33,199,255,.18)' }, lineStyle: { color: '#21c7ff', width: 2.5 }, itemStyle: { color: '#21c7ff' } }]
    });
  })();
}
