const MOCK_KEYWORDS = [
    { id: 1, keyword: 'data science course', volume: 12000, competition: 'High', cpc: 85, difficulty: 72, intent: 'Commercial', ranking: 4, opportunity: 85 },
    { id: 2, keyword: 'data science training', volume: 8500, competition: 'Medium', cpc: 65, difficulty: 61, intent: 'Commercial', ranking: 8, opportunity: 78 },
    { id: 3, keyword: 'data science tutorial', volume: 6200, competition: 'Low', cpc: 40, difficulty: 45, intent: 'Informational', ranking: 2, opportunity: 60 },
    { id: 4, keyword: 'learn machine learning', volume: 9500, competition: 'High', cpc: 90, difficulty: 80, intent: 'Commercial', ranking: 15, opportunity: 70 },
    { id: 5, keyword: 'python for data science', volume: 15000, competition: 'High', cpc: 75, difficulty: 68, intent: 'Informational', ranking: 5, opportunity: 88 },
    { id: 6, keyword: 'data analytics certification', volume: 5400, competition: 'Medium', cpc: 120, difficulty: 55, intent: 'Commercial', ranking: 12, opportunity: 82 },
    { id: 7, keyword: 'what is data science', volume: 22000, competition: 'Low', cpc: 25, difficulty: 40, intent: 'Informational', ranking: 1, opportunity: 50 },
    { id: 8, keyword: 'data scientist salary', volume: 18000, competition: 'Medium', cpc: 35, difficulty: 50, intent: 'Informational', ranking: 3, opportunity: 65 },
    { id: 9, keyword: 'best data science bootcamp', volume: 4200, competition: 'High', cpc: 150, difficulty: 75, intent: 'Transactional', ranking: 22, opportunity: 90 },
    { id: 10, keyword: 'data science degree online', volume: 3800, competition: 'High', cpc: 200, difficulty: 85, intent: 'Transactional', ranking: 35, opportunity: 75 },
    // Generate more mock data up to 100...
];

for(let i=11; i<=100; i++) {
    MOCK_KEYWORDS.push({
        id: i,
        keyword: `data science topic ${i}`,
        volume: Math.floor(Math.random() * 5000) + 500,
        competition: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        cpc: Math.floor(Math.random() * 150) + 10,
        difficulty: Math.floor(Math.random() * 90) + 10,
        intent: ['Informational', 'Commercial', 'Transactional', 'Navigational'][Math.floor(Math.random() * 4)],
        ranking: Math.floor(Math.random() * 100) + 1,
        opportunity: Math.floor(Math.random() * 100)
    });
}

const MOCK_CAMPAIGNS = [
    { id: 1, name: 'Search - Data Science Course', type: 'Search', budget: 1500, status: 'Active', impressions: 45000, clicks: 3200, spend: 12500, conversions: 145, revenue: 45000 },
    { id: 2, name: 'Display - Retargeting', type: 'Display', budget: 500, status: 'Active', impressions: 120000, clicks: 1800, spend: 4500, conversions: 42, revenue: 12500 },
    { id: 3, name: 'Video - Brand Awareness', type: 'Video', budget: 800, status: 'Completed', impressions: 250000, clicks: 850, spend: 8000, conversions: 12, revenue: 2000 },
    { id: 4, name: 'Search - Machine Learning', type: 'Search', budget: 1200, status: 'Paused', impressions: 28000, clicks: 1950, spend: 6500, conversions: 85, revenue: 28000 },
    { id: 5, name: 'Search - Python Analytics', type: 'Search', budget: 900, status: 'Active', impressions: 32000, clicks: 2400, spend: 8200, conversions: 110, revenue: 35000 }
];

for(let i=6; i<=15; i++) {
    const spend = Math.floor(Math.random() * 10000) + 1000;
    MOCK_CAMPAIGNS.push({
        id: i,
        name: `Campaign Demo ${i}`,
        type: ['Search', 'Display', 'Video', 'Shopping'][Math.floor(Math.random() * 4)],
        budget: Math.floor(Math.random() * 2000) + 500,
        status: ['Active', 'Paused', 'Draft', 'Completed'][Math.floor(Math.random() * 4)],
        impressions: Math.floor(Math.random() * 100000) + 5000,
        clicks: Math.floor(Math.random() * 5000) + 100,
        spend: spend,
        conversions: Math.floor(Math.random() * 200) + 5,
        revenue: spend * (Math.random() * 3 + 1)
    });
}

const MOCK_TRAFFIC = [];
for(let i=0; i<30; i++) {
    MOCK_TRAFFIC.push({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        organic: Math.floor(Math.random() * 1500) + 500,
        paid: Math.floor(Math.random() * 800) + 200,
        direct: Math.floor(Math.random() * 400) + 100,
        social: Math.floor(Math.random() * 300) + 50
    });
}

function initializeApp() {
    if (!localStorage.getItem('devseed_keywords')) {
        localStorage.setItem('devseed_keywords', JSON.stringify(MOCK_KEYWORDS));
    }
    if (!localStorage.getItem('devseed_campaigns')) {
        localStorage.setItem('devseed_campaigns', JSON.stringify(MOCK_CAMPAIGNS));
    }
    if (!localStorage.getItem('devseed_traffic')) {
        localStorage.setItem('devseed_traffic', JSON.stringify(MOCK_TRAFFIC));
    }
    if (!localStorage.getItem('devseed_settings')) {
        localStorage.setItem('devseed_settings', JSON.stringify({
            theme: 'light',
            companyName: 'DEVSEEDLOGIC',
            email: 'admin@devseedlogic.com'
        }));
    }
}

// Call this immediately to ensure data exists
initializeApp();
