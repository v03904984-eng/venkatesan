document.addEventListener('DOMContentLoaded', () => {
    let keywords = JSON.parse(localStorage.getItem('devseed_keywords')) || [];

    const tableBody = document.getElementById('keywordTableBody');
    const searchKw = document.getElementById('searchKw');
    const filterIntent = document.getElementById('filterIntent');
    const filterComp = document.getElementById('filterComp');
    const sortBy = document.getElementById('sortBy');

    function renderTable() {
        if (!tableBody) return;
        
        let filtered = [...keywords];
        
        // Search
        if (searchKw.value) {
            filtered = filtered.filter(k => k.keyword.toLowerCase().includes(searchKw.value.toLowerCase()));
        }
        // Filters
        if (filterIntent.value) {
            filtered = filtered.filter(k => k.intent === filterIntent.value);
        }
        if (filterComp.value) {
            filtered = filtered.filter(k => k.competition === filterComp.value);
        }
        
        // Sorting
        const [sortField, sortDir] = sortBy.value.split('-');
        filtered.sort((a, b) => {
            let valA = a[sortField];
            let valB = b[sortField];
            if (sortDir === 'asc') return valA > valB ? 1 : -1;
            else return valA < valB ? 1 : -1;
        });

        tableBody.innerHTML = '';
        filtered.slice(0, 50).forEach(kw => { // Limit to 50 for performance
            let diffClass = kw.difficulty < 40 ? 'bg-success' : (kw.difficulty < 70 ? 'bg-warning' : 'bg-danger');
            let intentBadge = kw.intent === 'Commercial' ? 'primary' : (kw.intent === 'Informational' ? 'info' : 'secondary');

            tableBody.innerHTML += `
                <tr>
                    <td class="fw-bold">${kw.keyword}</td>
                    <td>${formatNumber(kw.volume)}</td>
                    <td>
                        <div class="d-flex align-items-center gap-2">
                            <span>${kw.difficulty}</span>
                            <div class="progress flex-grow-1" style="height: 6px;">
                                <div class="progress-bar ${diffClass}" style="width: ${kw.difficulty}%"></div>
                            </div>
                        </div>
                    </td>
                    <td>${kw.competition}</td>
                    <td>₹${kw.cpc}</td>
                    <td><span class="badge bg-${intentBadge}">${kw.intent}</span></td>
                    <td>${kw.ranking || '-'}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteKeyword(${kw.id})">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
    }

    if (searchKw) {
        searchKw.addEventListener('input', renderTable);
        filterIntent.addEventListener('change', renderTable);
        filterComp.addEventListener('change', renderTable);
        sortBy.addEventListener('change', renderTable);
    }

    // Add Keyword Form
    const addForm = document.getElementById('addKwForm');
    if (addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newKw = {
                id: Date.now(),
                keyword: document.getElementById('newKw').value,
                volume: parseInt(document.getElementById('newVolume').value),
                competition: parseInt(document.getElementById('newDiff').value) > 70 ? 'High' : 'Medium',
                cpc: parseInt(document.getElementById('newCpc').value),
                difficulty: parseInt(document.getElementById('newDiff').value),
                intent: document.getElementById('newIntent').value,
                ranking: 0,
                opportunity: 100 - parseInt(document.getElementById('newDiff').value)
            };
            keywords.push(newKw);
            localStorage.setItem('devseed_keywords', JSON.stringify(keywords));
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('addKeywordModal'));
            modal.hide();
            addForm.reset();
            renderTable();
        });
    }

    // Analyze Keyword Logic (Simulated)
    const analyzeBtn = document.getElementById('analyzeBtn');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', () => {
            const input = document.getElementById('analysisInput').value;
            if (!input) return;
            
            const resDiv = document.getElementById('analysisResults');
            const resBody = document.getElementById('analysisTableBody');
            
            resBody.innerHTML = `
                <tr>
                    <td class="fw-bold">${input}</td>
                    <td>${formatNumber(Math.floor(Math.random() * 20000) + 1000)}</td>
                    <td>High</td>
                    <td>₹${Math.floor(Math.random() * 100) + 10}</td>
                    <td>${Math.floor(Math.random() * 50) + 40}</td>
                    <td>Commercial</td>
                    <td><button class="btn btn-sm btn-success" onclick="saveSimKw('${input}')">Save</button></td>
                </tr>
                <tr>
                    <td class="fw-bold">${input} tutorial</td>
                    <td>${formatNumber(Math.floor(Math.random() * 5000) + 500)}</td>
                    <td>Low</td>
                    <td>₹${Math.floor(Math.random() * 30) + 5}</td>
                    <td>${Math.floor(Math.random() * 30) + 10}</td>
                    <td>Informational</td>
                    <td><button class="btn btn-sm btn-success" onclick="saveSimKw('${input} tutorial')">Save</button></td>
                </tr>
            `;
            resDiv.style.display = 'block';
        });
    }

    window.deleteKeyword = function(id) {
        keywords = keywords.filter(k => k.id !== id);
        localStorage.setItem('devseed_keywords', JSON.stringify(keywords));
        renderTable();
    };

    window.saveSimKw = function(kwStr) {
        const newKw = {
            id: Date.now(),
            keyword: kwStr,
            volume: Math.floor(Math.random() * 10000) + 1000,
            competition: 'Medium',
            cpc: Math.floor(Math.random() * 100),
            difficulty: Math.floor(Math.random() * 80) + 10,
            intent: 'Commercial',
            ranking: 0,
            opportunity: 50
        };
        keywords.push(newKw);
        localStorage.setItem('devseed_keywords', JSON.stringify(keywords));
        renderTable();
        alert('Keyword Saved!');
    };

    renderTable();
});
