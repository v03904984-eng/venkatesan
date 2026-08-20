document.addEventListener('DOMContentLoaded', () => {
    let campaigns = JSON.parse(localStorage.getItem('devseed_campaigns')) || [];
    
    const tableBody = document.getElementById('campaignTableBody');
    
    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = '';
        
        campaigns.forEach(camp => {
            let ctr = camp.impressions > 0 ? ((camp.clicks / camp.impressions) * 100).toFixed(1) : 0;
            let roas = camp.spend > 0 ? (camp.revenue / camp.spend).toFixed(1) : 0;
            
            let statusBadge = 'secondary';
            if(camp.status === 'Active') statusBadge = 'success';
            if(camp.status === 'Paused') statusBadge = 'warning';
            if(camp.status === 'Completed') statusBadge = 'info';

            let typeIcon = 'fa-magnifying-glass';
            if(camp.type === 'Display') typeIcon = 'fa-image';
            if(camp.type === 'Video') typeIcon = 'fa-video';
            if(camp.type === 'Shopping') typeIcon = 'fa-bag-shopping';

            tableBody.innerHTML += `
                <tr>
                    <td class="fw-bold"><i class="fa-solid ${typeIcon} text-muted me-2"></i> ${camp.name}</td>
                    <td>${camp.type}</td>
                    <td><span class="badge bg-${statusBadge}">${camp.status}</span></td>
                    <td>₹${formatNumber(camp.budget)}/day</td>
                    <td>₹${formatNumber(camp.spend)}</td>
                    <td>${formatNumber(camp.clicks)}</td>
                    <td>${ctr}%</td>
                    <td>${camp.conversions}</td>
                    <td class="fw-bold text-${roas > 2 ? 'success' : 'danger'}">${roas}x</td>
                    <td>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteCampaign(${camp.id})">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
        
        renderCharts();
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#e0e0e0' : '#333';
    const gridColor = isDark ? '#333333' : '#e9ecef';
    let chartImpClick = null;
    let chartRoas = null;

    function renderCharts() {
        const top5 = campaigns.slice(0, 5);
        const labels = top5.map(c => c.name.substring(0, 15) + '...');
        
        const ctxImpClick = document.getElementById('adsImpClickChart');
        if (ctxImpClick) {
            if (chartImpClick) chartImpClick.destroy();
            chartImpClick = new Chart(ctxImpClick, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [
                        { label: 'Impressions', data: top5.map(c => c.impressions), backgroundColor: 'rgba(67, 97, 238, 0.5)', yAxisID: 'y' },
                        { label: 'Clicks', data: top5.map(c => c.clicks), backgroundColor: '#4361ee', yAxisID: 'y1' }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: textColor } } },
                    scales: {
                        x: { ticks: { color: textColor }, grid: { color: gridColor } },
                        y: { position: 'left', ticks: { color: textColor }, grid: { color: gridColor } },
                        y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: textColor } }
                    }
                }
            });
        }

        const ctxRoas = document.getElementById('adsRoasChart');
        if (ctxRoas) {
            if (chartRoas) chartRoas.destroy();
            chartRoas = new Chart(ctxRoas, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'ROAS (x)',
                        data: top5.map(c => c.spend > 0 ? (c.revenue / c.spend).toFixed(1) : 0),
                        backgroundColor: '#06d6a0'
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: textColor } } },
                    scales: {
                        x: { ticks: { color: textColor }, grid: { color: gridColor } },
                        y: { ticks: { color: textColor }, grid: { color: gridColor } }
                    }
                }
            });
        }
    }

    const addForm = document.getElementById('addCampForm');
    if (addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newCamp = {
                id: Date.now(),
                name: document.getElementById('campName').value,
                type: document.getElementById('campType').value,
                budget: parseInt(document.getElementById('campBudget').value),
                status: document.getElementById('campStatus').value,
                impressions: 0,
                clicks: 0,
                spend: 0,
                conversions: 0,
                revenue: 0
            };
            campaigns.unshift(newCamp); // Add to top
            localStorage.setItem('devseed_campaigns', JSON.stringify(campaigns));
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('addCampaignModal'));
            modal.hide();
            addForm.reset();
            renderTable();
        });
    }

    window.deleteCampaign = function(id) {
        campaigns = campaigns.filter(c => c.id !== id);
        localStorage.setItem('devseed_campaigns', JSON.stringify(campaigns));
        renderTable();
    };

    renderTable();
});
