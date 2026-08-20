document.addEventListener('DOMContentLoaded', () => {
    const trafficData = JSON.parse(localStorage.getItem('devseed_traffic')) || [];
    const campaignData = JSON.parse(localStorage.getItem('devseed_campaigns')) || [];
    
    let totalSessions = 0;
    trafficData.forEach(d => totalSessions += (d.organic + d.paid + d.direct + d.social));
    
    let totalCampConvs = 0;
    let totalCampRev = 0;
    campaignData.forEach(c => {
        totalCampConvs += c.conversions;
        totalCampRev += c.revenue;
    });

    // Simulate Conversions Breakdown
    const convTypes = [
        { name: 'Course Purchases', count: Math.floor(totalCampConvs * 0.4), valPer: 25000, icon: 'fa-cart-shopping' },
        { name: 'Lead Form Submissions', count: Math.floor(totalCampConvs * 0.35), valPer: 500, icon: 'fa-wpforms' },
        { name: 'Newsletter Signups', count: Math.floor(totalCampConvs * 0.15), valPer: 50, icon: 'fa-envelope-open-text' },
        { name: 'Phone Calls', count: Math.floor(totalCampConvs * 0.1), valPer: 1500, icon: 'fa-phone' }
    ];

    const tbody = document.getElementById('convTableBody');
    if (tbody) {
        convTypes.forEach(t => {
            let val = t.count * t.valPer;
            let rate = totalSessions > 0 ? ((t.count / totalSessions) * 100).toFixed(2) : 0;
            tbody.innerHTML += `
                <tr>
                    <td class="fw-bold"><i class="fa-solid ${t.icon} text-muted me-2"></i> ${t.name}</td>
                    <td>${formatNumber(t.count)}</td>
                    <td>₹${formatNumber(val)}</td>
                    <td>${rate}%</td>
                </tr>
            `;
        });
    }

    // Funnel Values
    if(document.getElementById('f-vis')) {
        let vis = totalSessions;
        let lp = Math.floor(vis * 0.6);
        let leads = Math.floor(lp * 0.2);
        let mql = Math.floor(leads * 0.4);
        let cust = Math.floor(mql * 0.5);

        document.getElementById('f-vis').textContent = formatNumber(vis);
        document.getElementById('f-lp').textContent = formatNumber(lp);
        document.getElementById('f-leads').textContent = formatNumber(leads);
        document.getElementById('f-mql').textContent = formatNumber(mql);
        document.getElementById('f-cust').textContent = formatNumber(cust);
    }

    // Chart
    const ctxTime = document.getElementById('convTimeChart');
    if (ctxTime) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const textColor = isDark ? '#e0e0e0' : '#333';
        const gridColor = isDark ? '#333333' : '#e9ecef';
        
        let dailyPurchases = trafficData.map(d => Math.floor(d.organic * 0.02 + Math.random() * 5));
        let dailyLeads = trafficData.map(d => Math.floor(d.organic * 0.05 + Math.random() * 10));

        new Chart(ctxTime, {
            type: 'bar',
            data: {
                labels: trafficData.map(d => d.date.split('-').slice(1).join('/')),
                datasets: [
                    { label: 'Purchases', data: dailyPurchases, backgroundColor: '#06d6a0' },
                    { label: 'Leads', data: dailyLeads, backgroundColor: '#4361ee' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: {
                    x: { stacked: true, ticks: { color: textColor }, grid: { color: gridColor } },
                    y: { stacked: true, ticks: { color: textColor }, grid: { color: gridColor } }
                },
                plugins: { legend: { labels: { color: textColor } } }
            }
        });
    }
});
