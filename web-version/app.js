// Global variables
let currentSymptoms = [];
let recommendationHistory = [];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadRecommendationHistory();
    populateCommonSymptoms();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Enter key support for symptom input
    document.getElementById('symptomInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addSymptom();
        }
    });

    // Search functionality for common symptoms
    document.getElementById('symptomSearch').addEventListener('input', function(e) {
        filterCommonSymptoms(e.target.value);
    });
}

// Add symptom to the list
function addSymptom() {
    const input = document.getElementById('symptomInput');
    const symptom = input.value.trim();
    
    if (symptom && !currentSymptoms.includes(symptom)) {
        currentSymptoms.push(symptom);
        updateSymptomsDisplay();
        input.value = '';
    }
}

// Remove symptom from the list
function removeSymptom(symptom) {
    currentSymptoms = currentSymptoms.filter(s => s !== symptom);
    updateSymptomsDisplay();
}

// Update the symptoms display
function updateSymptomsDisplay() {
    const container = document.getElementById('symptomsContainer');
    const list = document.getElementById('symptomsList');
    
    if (currentSymptoms.length === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'block';
    list.innerHTML = currentSymptoms.map(symptom => 
        `<span class="symptom-chip">
            ${symptom}
            <button type="button" class="btn-close btn-close-white ms-2" onclick="removeSymptom('${symptom}')" style="font-size: 0.7rem;"></button>
        </span>`
    ).join('');
}

// Get vitamin recommendations
function getRecommendations() {
    if (currentSymptoms.length === 0) {
        alert('Please add at least one symptom to get recommendations.');
        return;
    }

    const results = findVitaminsForSymptoms(currentSymptoms);
    displayRecommendations(results);
    saveToHistory(currentSymptoms, results);
}

// Display recommendations
function displayRecommendations(recommendations) {
    const container = document.getElementById('resultsContainer');
    const list = document.getElementById('recommendationsList');
    
    if (recommendations.length === 0) {
        list.innerHTML = '<div class="alert alert-info">No specific vitamin recommendations found for your symptoms. Consider consulting a healthcare provider.</div>';
    } else {
        list.innerHTML = recommendations.map(vitamin => createVitaminCard(vitamin)).join('');
    }
    
    container.style.display = 'block';
    container.scrollIntoView({ behavior: 'smooth' });
}

// Create vitamin card HTML
function createVitaminCard(vitamin) {
    return `
        <div class="card vitamin-card">
            <div class="card-body">
                <h4 class="vitamin-title">${vitamin.name}</h4>
                <p class="vitamin-type">${vitamin.type.toUpperCase()}</p>
                
                <div class="dosage-info">
                    <h6><i class="fas fa-capsules"></i> Recommended Dosage:</h6>
                    <p><strong>Daily:</strong> ${vitamin.dosage.daily}</p>
                    <p><strong>For Deficiency:</strong> ${vitamin.dosage.deficiency}</p>
                </div>

                <div class="mb-3">
                    <h6><i class="fas fa-heart"></i> Key Benefits:</h6>
                    <ul class="benefits-list">
                        ${vitamin.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                    </ul>
                </div>

                <div class="mb-3">
                    <h6><i class="fas fa-search"></i> Matching Symptoms:</h6>
                    ${vitamin.matchingSymptoms.map(symptom => 
                        `<span class="symptom-chip matching-chip">${symptom}</span>`
                    ).join('')}
                </div>

                <div class="mb-3">
                    <h6><i class="fas fa-leaf"></i> Natural Sources:</h6>
                    <p class="sources-text">${vitamin.sources.join(', ')}</p>
                </div>

                ${vitamin.warnings.length > 0 ? `
                    <div class="warning-box">
                        <h6 class="warning-text"><i class="fas fa-exclamation-triangle"></i> Important Warnings:</h6>
                        <ul class="warning-text">
                            ${vitamin.warnings.map(warning => `<li>${warning}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Clear all symptoms and results
function clearAll() {
    currentSymptoms = [];
    updateSymptomsDisplay();
    document.getElementById('resultsContainer').style.display = 'none';
    document.getElementById('symptomInput').value = '';
}

// Populate common symptoms modal
function populateCommonSymptoms() {
    const container = document.getElementById('commonSymptomsList');
    container.innerHTML = commonSymptoms.map(symptom => 
        `<div class="col-md-6 col-lg-4 mb-2">
            <button class="btn btn-outline-primary btn-sm w-100" onclick="selectCommonSymptom('${symptom}')">
                ${symptom}
            </button>
        </div>`
    ).join('');
}

// Filter common symptoms based on search
function filterCommonSymptoms(searchTerm) {
    const filtered = commonSymptoms.filter(symptom => 
        symptom.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const container = document.getElementById('commonSymptomsList');
    container.innerHTML = filtered.map(symptom => 
        `<div class="col-md-6 col-lg-4 mb-2">
            <button class="btn btn-outline-primary btn-sm w-100" onclick="selectCommonSymptom('${symptom}')">
                ${symptom}
            </button>
        </div>`
    ).join('');
}

// Select a common symptom
function selectCommonSymptom(symptom) {
    if (!currentSymptoms.includes(symptom)) {
        currentSymptoms.push(symptom);
        updateSymptomsDisplay();
    }
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('symptomsModal'));
    if (modal) {
        modal.hide();
    }
}

// Save recommendation to history
function saveToHistory(symptoms, recommendations) {
    const historyEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        symptoms: [...symptoms],
        recommendations: recommendations
    };
    
    recommendationHistory.unshift(historyEntry);
    localStorage.setItem('vitaminRecommendationHistory', JSON.stringify(recommendationHistory));
}

// Load recommendation history
function loadRecommendationHistory() {
    const saved = localStorage.getItem('vitaminRecommendationHistory');
    if (saved) {
        recommendationHistory = JSON.parse(saved);
    }
}

// Show common symptoms modal
function showCommonSymptoms() {
    const modal = new bootstrap.Modal(document.getElementById('symptomsModal'));
    modal.show();
}

// Add click handler for common symptoms button
document.addEventListener('DOMContentLoaded', function() {
    // Add a button to show common symptoms
    const inputGroup = document.querySelector('.input-group');
    const commonSymptomsBtn = document.createElement('button');
    commonSymptomsBtn.className = 'btn btn-outline-secondary';
    commonSymptomsBtn.innerHTML = '<i class="fas fa-list"></i>';
    commonSymptomsBtn.title = 'Browse common symptoms';
    commonSymptomsBtn.onclick = showCommonSymptoms;
    inputGroup.appendChild(commonSymptomsBtn);
});
