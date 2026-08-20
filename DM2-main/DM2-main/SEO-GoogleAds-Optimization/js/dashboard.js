document.addEventListener('DOMContentLoaded', () => {
    // Load mock data from localStorage
    const trafficData = JSON.parse(localStorage.getItem('devseed_traffic')) || [];
    const keywordData = JSON.parse(localStorage.getItem('devseed_keywords')) || [];
    const campaignData = JSON.parse(localStorage.getItem('devseed_campaigns')) || [];

    // Calculate Dashboard KPIs
    let totalOrganic = 0;
    trafficData.forEach(day => totalOrganic += day.organic);
    
    let totalClicks = 0;
    let totalSpend = 0;
    let totalConversions = 0;
    campaignData.forEach(camp => {
        totalClicks += camp.clicks;
        totalSpend += camp.spend;
        totalConversions += camp.conversions;
    });

    let page1Keywords = keywordData.filter(kw => kw.ranking <= 10).length;
    let conversionRate = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(1) : 0;
    
    let totalRevenue = campaignData.reduce((acc, curr) => acc + curr.revenue, 0);
    let avgRoas = totalSpend > 0 ? (totalRevenue / totalSpend).toFixed(1) : 0;

    // Update KPI UI
    if (document.getElementById('kpi-organic')) {
        document.getElementById('kpi-organic').textContent = formatNumber(totalOrganic);
        document.getElementById('kpi-clicks').textContent = formatNumber(totalClicks);
        document.getElementById('kpi-spend').textContent = formatCurrency(totalSpend);
        document.getElementById('kpi-conversions').textContent = formatNumber(totalConversions);
        
        document.getElementById('kpi-page1').textContent = formatNumber(page1Keywords);
        document.getElementById('kpi-conv-rate').textContent = conversionRate + '%';
        document.getElementById('kpi-roas').textContent = avgRoas + 'x';
        document.getElementById('kpi-total-kw').textContent = formatNumber(keywordData.length);
    }

    // Chart Options Theme Utility
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#e0e0e0' : '#333';
    const gridColor = isDark ? '#333333' : '#e9ecef';

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { labels: { color: textColor } }
        },
        scales: {
            x: { ticks: { color: textColor }, grid: { color: gridColor } },
            y: { ticks: { color: textColor }, grid: { color: gridColor } }
        }
    };

    // 1. Organic Traffic Trend Chart (Line)
    const ctxTraffic = document.getElementById('trafficChart');
    if (ctxTraffic) {
        new Chart(ctxTraffic, {
            type: 'line',
            data: {
                labels: trafficData.map(d => d.date.split('-').slice(1).join('/')),
                datasets: [{
                    label: 'Organic Traffic',
                    data: trafficData.map(d => d.organic),
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: commonOptions
        });
    }

    // 2. Keyword Ranking Distribution Chart (Doughnut)
    const ctxRanking = document.getElementById('rankingChart');
    if (ctxRanking) {
        const ranks = { '1-3': 0, '4-10': 0, '11-20': 0, '21-50': 0, '50+': 0 };
        keywordData.forEach(kw => {
            if (kw.ranking <= 3) ranks['1-3']++;
            else if (kw.ranking <= 10) ranks['4-10']++;
            else if (kw.ranking <= 20) ranks['11-20']++;
            else if (kw.ranking <= 50) ranks['21-50']++;
            else ranks['50+']++;
        });

        new Chart(ctxRanking, {
            type: 'doughnut',
            data: {
                labels: ['Pos 1-3', 'Pos 4-10', 'Pos 11-20', 'Pos 21-50', 'Pos 50+'],
                datasets: [{
                    data: Object.values(ranks),
                    backgroundColor: ['#4cc9f0', '#4895ef', '#4361ee', '#3f37c9', '#3a0ca3']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right', labels: { color: textColor } }
                }
            }
        });
    }

    // 3. Google Ads Performance (Bar)
    const ctxAds = document.getElementById('adsPerformanceChart');
    if (ctxAds) {
        const topCampaigns = campaignData.slice(0, 5);
        new Chart(ctxAds, {
            type: 'bar',
            data: {
                labels: topCampaigns.map(c => c.name.split(' - ')[1] || c.name),
                datasets: [
                    {
                        label: 'Clicks',
                        data: topCampaigns.map(c => c.clicks),
                        backgroundColor: '#4361ee'
                    },
                    {
                        label: 'Conversions',
                        data: topCampaigns.map(c => c.conversions),
                        backgroundColor: '#06d6a0',
                        type: 'line',
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { ticks: { color: textColor }, grid: { color: gridColor } },
                    y: { type: 'linear', position: 'left', ticks: { color: textColor }, grid: { color: gridColor } },
                    y1: { type: 'linear', position: 'right', grid: { drawOnChartArea: false }, ticks: { color: textColor } }
                },
                plugins: {
                    legend: { labels: { color: textColor } }
                }
            }
        });
    }

    // 4. Conversion Trend Chart (Line)
    const ctxConv = document.getElementById('conversionTrendChart');
    if (ctxConv) {
        // Generate daily conversion mock data based on total conversions
        const dailyConversions = trafficData.map(d => Math.floor(d.organic * 0.05 + Math.random() * 10));
        new Chart(ctxConv, {
            type: 'line',
            data: {
                labels: trafficData.map(d => d.date.split('-').slice(1).join('/')),
                datasets: [{
                    label: 'Daily Conversions',
                    data: dailyConversions,
                    borderColor: '#f72585',
                    backgroundColor: 'rgba(247, 37, 133, 0.1)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: true
                }]
            },
            options: commonOptions
        });
    }
});
