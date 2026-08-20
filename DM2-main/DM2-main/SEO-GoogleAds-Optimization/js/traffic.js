document.addEventListener('DOMContentLoaded', () => {
    const trafficData = JSON.parse(localStorage.getItem('devseed_traffic')) || [];
    
    let tOrg = 0, tPaid = 0, tDir = 0, tSoc = 0;
    trafficData.forEach(d => {
        tOrg += d.organic;
        tPaid += d.paid;
        tDir += d.direct;
        tSoc += d.social;
    });
    
    let totalSessions = tOrg + tPaid + tDir + tSoc;
    let newUsers = Math.floor(totalSessions * 0.65);
    
    if(document.getElementById('tr-total')) {
        document.getElementById('tr-total').textContent = formatNumber(totalSessions);
        document.getElementById('tr-new').textContent = formatNumber(newUsers);
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#e0e0e0' : '#333';
    const gridColor = isDark ? '#333333' : '#e9ecef';
    const commonOptions = {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: textColor } } },
        scales: {
            x: { ticks: { color: textColor }, grid: { color: gridColor } },
            y: { ticks: { color: textColor }, grid: { color: gridColor } }
        }
    };

    // 1. Traffic Sources (Line)
    const ctxSource = document.getElementById('trafficSourceChart');
    if (ctxSource) {
        new Chart(ctxSource, {
            type: 'line',
            data: {
                labels: trafficData.map(d => d.date.split('-').slice(1).join('/')),
                datasets: [
                    { label: 'Organic', data: trafficData.map(d => d.organic), borderColor: '#4361ee', tension: 0.3 },
                    { label: 'Paid', data: trafficData.map(d => d.paid), borderColor: '#f72585', tension: 0.3 },
                    { label: 'Direct', data: trafficData.map(d => d.direct), borderColor: '#4cc9f0', tension: 0.3 },
                    { label: 'Social', data: trafficData.map(d => d.social), borderColor: '#f8961e', tension: 0.3 }
                ]
            },
            options: commonOptions
        });
    }

    // 2. Device Types (Doughnut)
    const ctxDevice = document.getElementById('deviceChart');
    if (ctxDevice) {
        new Chart(ctxDevice, {
            type: 'doughnut',
            data: {
                labels: ['Desktop', 'Mobile', 'Tablet'],
                datasets: [{
                    data: [55, 35, 10],
                    backgroundColor: ['#4361ee', '#4cc9f0', '#f72585']
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
            }
        });
    }

    // 3. Acquisition (Bar)
    const ctxAcq = document.getElementById('acquisitionChart');
    if (ctxAcq) {
        new Chart(ctxAcq, {
            type: 'bar',
            data: {
                labels: ['Organic', 'Paid', 'Direct', 'Social'],
                datasets: [{
                    label: 'Total Sessions',
                    data: [tOrg, tPaid, tDir, tSoc],
                    backgroundColor: ['#4361ee', '#f72585', '#4cc9f0', '#f8961e']
                }]
            },
            options: commonOptions
        });
    }

    // Top Locations Table
    const locBody = document.getElementById('locationTableBody');
    if (locBody) {
        const locations = [
            { city: 'Chennai', pct: 25 },
            { city: 'Bengaluru', pct: 22 },
            { city: 'Mumbai', pct: 18 },
            { city: 'Hyderabad', pct: 15 },
            { city: 'Delhi', pct: 10 },
            { city: 'Coimbatore', pct: 5 },
            { city: 'Madurai', pct: 5 }
        ];
        
        locations.forEach(loc => {
            let sess = Math.floor(totalSessions * (loc.pct / 100));
            locBody.innerHTML += `
                <tr>
                    <td>${loc.city}</td>
                    <td>${formatNumber(sess)}</td>
                    <td>
                        <div class="d-flex align-items-center gap-2">
                            <span style="width: 35px">${loc.pct}%</span>
                            <div class="progress flex-grow-1" style="height: 5px;">
                                <div class="progress-bar bg-primary" style="width: ${loc.pct}%"></div>
                            </div>
                        </div>
                    </td>
                </tr>
            `;
        });
    }
});
