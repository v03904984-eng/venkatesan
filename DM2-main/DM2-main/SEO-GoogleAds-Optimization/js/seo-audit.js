document.addEventListener('DOMContentLoaded', () => {
    const seoForm = document.getElementById('seoForm');
    const demoUrlBtn = document.getElementById('runDemoUrlBtn');
    const seoResults = document.getElementById('seoResults');
    const checklist = document.getElementById('auditChecklist');
    const scoreCircle = document.getElementById('seoScoreCircle');

    function checkKeywordPresence(text, keyword) {
        return text.toLowerCase().includes(keyword.toLowerCase());
    }

    function createListItem(label, passed, msg) {
        const icon = passed ? '<i class="fa-solid fa-check text-success"></i>' : '<i class="fa-solid fa-xmark text-danger"></i>';
        return `
            <li class="list-group-item d-flex justify-content-between align-items-start bg-transparent" style="color: var(--text-color);">
                <div class="ms-2 me-auto">
                    <div class="fw-bold">${label}</div>
                    <small class="text-muted">${msg}</small>
                </div>
                <span>${icon}</span>
            </li>
        `;
    }

    function runAudit(kw, title, meta, h1, content) {
        let score = 100;
        let checks = [];
        let points = 100 / 5; // 5 main checks

        // 1. Title Tag
        let titlePass = false;
        let titleMsg = '';
        if (title.length >= 50 && title.length <= 60) {
            titlePass = checkKeywordPresence(title, kw);
            titleMsg = titlePass ? 'Good length and contains keyword.' : 'Good length, but missing target keyword.';
            if (!titlePass) score -= points / 2;
        } else {
            titleMsg = `Length is ${title.length} chars (aim for 50-60).`;
            score -= points;
        }
        checks.push(createListItem('Title Tag', titlePass, titleMsg));

        // 2. Meta Description
        let metaPass = false;
        let metaMsg = '';
        if (meta.length >= 150 && meta.length <= 160) {
            metaPass = checkKeywordPresence(meta, kw);
            metaMsg = metaPass ? 'Good length and contains keyword.' : 'Good length, but missing keyword.';
            if (!metaPass) score -= points / 2;
        } else {
            metaMsg = `Length is ${meta.length} chars (aim for 150-160).`;
            score -= points;
        }
        checks.push(createListItem('Meta Description', metaPass, metaMsg));

        // 3. H1 Tag
        let h1Pass = checkKeywordPresence(h1, kw);
        if (!h1Pass) score -= points;
        checks.push(createListItem('H1 Tag', h1Pass, h1Pass ? 'Contains target keyword.' : 'Missing target keyword.'));

        // 4. Content Word Count
        let words = content.trim().split(/\s+/).length;
        let wordPass = words >= 300;
        if (!wordPass) score -= points;
        checks.push(createListItem('Word Count', wordPass, `Content has ${words} words (aim for 300+).`));

        // 5. Keyword Density
        let kwRegex = new RegExp(kw, 'gi');
        let matches = content.match(kwRegex);
        let count = matches ? matches.length : 0;
        let density = ((count / words) * 100).toFixed(1);
        
        let densityPass = density >= 1 && density <= 3;
        let denMsg = `Density is ${density}% (${count} occurrences).`;
        if (density < 1) denMsg += ' Try to use it more often.';
        if (density > 3) denMsg += ' Warning: Keyword stuffing.';
        if (!densityPass) score -= points;
        checks.push(createListItem('Keyword Density', densityPass, denMsg));

        // Render Results
        document.getElementById('resWords').textContent = words + ' words';
        document.getElementById('resDensity').textContent = density + '%';
        
        score = Math.max(0, Math.round(score));
        scoreCircle.textContent = score;
        
        scoreCircle.className = 'score-circle'; // reset
        if (score >= 80) scoreCircle.classList.add('score-good');
        else if (score >= 50) scoreCircle.classList.add('score-avg');
        else scoreCircle.classList.add('score-poor');

        checklist.innerHTML = checks.join('');
        seoResults.style.display = 'block';
    }

    if (seoForm) {
        seoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const kw = document.getElementById('seoKeyword').value;
            const title = document.getElementById('seoTitle').value;
            const meta = document.getElementById('seoMeta').value;
            const h1 = document.getElementById('seoH1').value;
            const content = document.getElementById('seoContent').value;
            
            runAudit(kw, title, meta, h1, content);
        });
    }

    if (demoUrlBtn) {
        demoUrlBtn.addEventListener('click', () => {
            const url = document.getElementById('demoUrl').value;
            if(!url) return;
            
            // Simulate random audit
            document.getElementById('seoKeyword').value = 'auto generated kw';
            document.getElementById('seoTitle').value = 'A '.repeat(10) + 'auto generated kw';
            document.getElementById('seoMeta').value = 'B '.repeat(40) + 'auto generated kw';
            document.getElementById('seoH1').value = 'auto generated kw heading';
            document.getElementById('seoContent').value = ('Word word auto generated kw word ').repeat(15);
            
            seoForm.dispatchEvent(new Event('submit'));
        });
    }
});
