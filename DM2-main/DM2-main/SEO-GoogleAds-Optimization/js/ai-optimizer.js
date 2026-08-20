document.addEventListener('DOMContentLoaded', () => {
    const keywords = JSON.parse(localStorage.getItem('devseed_keywords')) || [];
    const campaigns = JSON.parse(localStorage.getItem('devseed_campaigns')) || [];

    function generateRecommendations() {
        const seoList = document.getElementById('seoRecList');
        const adsList = document.getElementById('adsRecList');
        const kwBody = document.getElementById('aiKwTableBody');

        if (!seoList || !adsList || !kwBody) return;

        // SEO Recs
        let seoRecs = [];
        let highOppKws = keywords.filter(k => k.opportunity > 80 && k.ranking > 10);
        if (highOppKws.length > 0) {
            seoRecs.push(`Target low-difficulty keyword: "<b>${highOppKws[0].keyword}</b>" to improve rankings quickly.`);
        }
        seoRecs.push(`Improve title tags for top 5 ranking pages to boost CTR.`);
        seoRecs.push(`Add target keywords to H1 tags for pages missing them.`);
        seoRecs.push(`Create more long-form content around "Data Science" topics.`);
        
        seoList.innerHTML = seoRecs.map(r => `<li class="list-group-item bg-transparent" style="color: var(--text-color);"><i class="fa-solid fa-check text-success me-2"></i> ${r}</li>`).join('');

        // Ads Recs
        let adsRecs = [];
        let lowRoas = campaigns.filter(c => c.spend > 0 && (c.revenue / c.spend) < 2);
        let highConv = campaigns.filter(c => c.conversions > 50).sort((a,b) => b.conversions - a.conversions);
        
        if (lowRoas.length > 0) {
            adsRecs.push(`Reduce spending on campaign "<b>${lowRoas[0].name}</b>" due to low ROAS.`);
        }
        if (highConv.length > 0) {
            adsRecs.push(`Increase budget for "<b>${highConv[0].name}</b>" as it's highly converting.`);
        }
        adsRecs.push(`Improve low-CTR ad copies in Display campaigns.`);
        adsRecs.push(`Add negative keywords to reduce wasted spend.`);
        
        adsList.innerHTML = adsRecs.map(r => `<li class="list-group-item bg-transparent" style="color: var(--text-color);"><i class="fa-solid fa-arrow-trend-up text-primary me-2"></i> ${r}</li>`).join('');

        // KW Opportunities
        let opps = keywords.filter(k => k.difficulty < 40 && k.volume > 5000).slice(0, 3);
        kwBody.innerHTML = opps.map(k => `
            <tr>
                <td class="fw-bold text-primary">${k.keyword}</td>
                <td>High volume (${formatNumber(k.volume)}) + low difficulty (${k.difficulty}) + ${k.intent.toLowerCase()} intent.</td>
            </tr>
        `).join('');
        
        if(opps.length === 0) {
            kwBody.innerHTML = `<tr><td class="fw-bold text-primary">data science course offline</td><td>High commercial intent + medium difficulty + strong local relevance.</td></tr>`;
        }
    }

    const runAiBtn = document.getElementById('runAiBtn');
    if (runAiBtn) {
        runAiBtn.addEventListener('click', () => {
            const btn = runAiBtn;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';
            setTimeout(() => {
                generateRecommendations();
                btn.innerHTML = '<i class="fa-solid fa-rotate"></i> Refresh Analysis';
            }, 800);
        });
        generateRecommendations();
    }

    // Ad Copy Generator
    const genBtn = document.getElementById('generateCopyBtn');
    if (genBtn) {
        genBtn.addEventListener('click', () => {
            const prod = document.getElementById('aiProduct').value;
            const kw = document.getElementById('aiKeyword').value;
            const tone = document.getElementById('aiTone').value;
            
            let h1, h2, d1, d2;
            
            if (tone === 'Professional') {
                h1 = `Master ${prod} with Industry Experts`;
                h2 = `Enroll in our ${kw} program today`;
                d1 = `Learn essential skills and advance your career. Expert-led ${kw.toLowerCase()}.`;
                d2 = `Gain practical experience and get certified. Join thousands of successful alumni.`;
            } else if (tone === 'Promotional') {
                h1 = `Save 50% on ${prod} Today!`;
                h2 = `Best ${kw} - Limited Time Offer`;
                d1 = `Don't miss out on our top-rated ${kw.toLowerCase()}. Start learning right now!`;
                d2 = `Claim your discount and unlock all premium materials. Enroll instantly.`;
            } else {
                h1 = `What is ${prod}? Learn from Basics`;
                h2 = `The Ultimate Guide to ${kw}`;
                d1 = `Start from scratch and understand the core concepts of ${kw.toLowerCase()} easily.`;
                d2 = `Interactive lessons, quizzes, and real-world examples. Free trial available.`;
            }
            
            document.getElementById('resH1').textContent = h1;
            document.getElementById('resH2').textContent = h2;
            document.getElementById('resD1').textContent = d1;
            document.getElementById('resD2').textContent = d2;
            
            document.getElementById('aiCopyResult').style.display = 'block';
        });
    }
});
