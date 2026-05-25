// ========================================
// GLOBAL STATE & CONFIGURATION
// ========================================

let selectedVocabulary = null;
let currentStage = 'landing';

// Sample verbs for Stage 1 (no AI needed)
const SAMPLE_VERBS = {
    logical: ['carries', 'uses', 'needs', 'finds', 'checks', 'shows', 'requires', 'contains', 'provides', 'includes', 'holds', 'examines', 'reviews', 'processes', 'validates', 'manages', 'operates', 'supplies'],
    creative: ['transforms', 'illuminates', 'devours', 'sculpts', 'ignites', 'whispers', 'embraces', 'shatters', 'weaves', 'dissolves']
};

// Stage states
let level1State = { current: 0, total: 10, questions: [] };
let level2State = { current: 0, total: 10, questions: [] };
let stage2State = { currentLevel: 3, current: 0, total: 10, questions: [], usedPairs: [] };
let stage3State = { svos: [], minRequired: 5, maxAllowed: 12 };
let stage4State = { revisions: [], selectedSVO: null, minRequired: 3 };

// ========================================
// UTILITY FUNCTIONS
// ========================================

function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function hideAllSections() {
    document.querySelectorAll('#landing-section, #stage1-section, #stage2-section, #transition-section, #stage3-section, #stage4-section').forEach(section => {
        section.classList.add('hidden');
    });
}

// ========================================
// API CALL FUNCTION (SERVERLESS)
// ========================================

async function callAnthropicAPI(requestBody) {
    try {
        const response = await fetch('/api/anthropic-proxy', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`API call failed: ${response.status}`);
        }

        const data = await response.json();
        
        // Extract text from response
        if (data.content && data.content.length > 0) {
            const textContent = data.content.find(c => c.type === 'text');
            if (textContent) {
                return textContent.text;
            }
        }
        
        throw new Error('No text content in response');
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ========================================
// NAVIGATION FUNCTIONS
// ========================================

function showLanding() {
    hideAllSections();
    document.getElementById('landing-section').classList.remove('hidden');
    currentStage = 'landing';
}

function showStage1() {
    const vocabulary = JSON.parse(localStorage.getItem('vocabulary') || 'null');
    if (!vocabulary || vocabulary.length !== 15) {
        alert('Please select vocabulary first!');
        showLanding();
        return;
    }
    
    hideAllSections();
    document.getElementById('stage1-section').classList.remove('hidden');
    currentStage = 'stage1';
    initLevel1();
}

function showStage2() {
    hideAllSections();
    document.getElementById('stage2-section').classList.remove('hidden');
    currentStage = 'stage2';
    initStage2Level3();
}

function showTransition() {
    hideAllSections();
    document.getElementById('transition-section').classList.remove('hidden');
    currentStage = 'transition';
}

function showStage3() {
    hideAllSections();
    document.getElementById('stage3-section').classList.remove('hidden');
    currentStage = 'stage3';
    initStage3();
}

function showStage4() {
    hideAllSections();
    document.getElementById('stage4-section').classList.remove('hidden');
    currentStage = 'stage4';
    initStage4();
}

// ========================================
// LANDING PAGE
// ========================================

// Preset vocabulary selection
document.querySelectorAll('.vocab-option').forEach(option => {
    option.addEventListener('click', function() {
        // Clear custom inputs
        for (let i = 1; i <= 15; i++) {
            document.getElementById(`w${i}`).value = '';
        }

        // Update selection
        document.querySelectorAll('.vocab-option').forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        
        selectedVocabulary = JSON.parse(this.dataset.vocab);
        document.getElementById('start-btn').disabled = false;
    });
});

// Custom vocabulary input
function checkCustomVocab() {
    const words = [];
    for (let i = 1; i <= 15; i++) {
        const word = document.getElementById(`w${i}`).value.trim().toLowerCase();
        if (word) words.push(word);
    }

    if (words.length === 15) {
        document.querySelectorAll('.vocab-option').forEach(opt => opt.classList.remove('selected'));
        selectedVocabulary = words;
        document.getElementById('start-btn').disabled = false;
    } else if (words.length > 0) {
        selectedVocabulary = null;
        document.getElementById('start-btn').disabled = true;
    } else {
        const hasPresetSelected = document.querySelector('.vocab-option.selected');
        document.getElementById('start-btn').disabled = !hasPresetSelected;
    }
}

for (let i = 1; i <= 15; i++) {
    document.getElementById(`w${i}`).addEventListener('input', checkCustomVocab);
}

// Start button
document.getElementById('start-btn').addEventListener('click', () => {
    if (!selectedVocabulary) {
        alert('Please select or create a vocabulary set!');
        return;
    }
    localStorage.setItem('vocabulary', JSON.stringify(selectedVocabulary));
    showStage1();
});

// ========================================
// STAGE 1 - LEVEL 1
// ========================================

function initLevel1() {
    level1State = { current: 0, total: 10, questions: [] };
    document.getElementById('level1-container').classList.remove('hidden');
    document.getElementById('level2-container').classList.add('hidden');
    document.getElementById('stage1-level-indicator').textContent = 'Level 1 of 2';
    loadLevel1Question();
}

function loadLevel1Question() {
    const vocabulary = JSON.parse(localStorage.getItem('vocabulary'));
    const q = level1State.current + 1;
    
    document.getElementById('level1-question-num').textContent = `Question ${q} of ${level1State.total}`;
    document.getElementById('level1-progress').style.width = `${(q / level1State.total) * 100}%`;

    const subject = randomChoice(vocabulary);
    const object = randomChoice(vocabulary.filter(w => w !== subject));
    const correctVerb = randomChoice(SAMPLE_VERBS.logical);
    const wrongVerbs = shuffle(SAMPLE_VERBS.logical.filter(v => v !== correctVerb)).slice(0, 3);
    const allVerbs = shuffle([correctVerb, ...wrongVerbs]);

    document.getElementById('level1-subject').textContent = subject;
    document.getElementById('level1-subject').classList.remove('loading');
    document.getElementById('level1-object').textContent = object;
    document.getElementById('level1-object').classList.remove('loading');

    const optionsContainer = document.getElementById('level1-options');
    optionsContainer.innerHTML = '';
    allVerbs.forEach(verb => {
        const option = document.createElement('div');
        option.className = 'verb-option';
        option.textContent = verb;
        option.dataset.verb = verb;
        option.dataset.correct = (verb === correctVerb) ? 'true' : 'false';
        option.addEventListener('click', () => selectLevel1Option(option));
        optionsContainer.appendChild(option);
    });

    level1State.questions.push({ subject, object, correct: correctVerb });
    document.getElementById('level1-feedback').classList.remove('show', 'green', 'red');
    document.getElementById('level1-submit').disabled = true;
    document.getElementById('level1-next').classList.add('hidden');
}

function selectLevel1Option(option) {
    document.querySelectorAll('#level1-options .verb-option').forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');
    document.getElementById('level1-submit').disabled = false;
}

document.getElementById('level1-submit').addEventListener('click', () => {
    const selected = document.querySelector('#level1-options .verb-option.selected');
    if (!selected) return;

    const isCorrect = selected.dataset.correct === 'true';
    const feedback = document.getElementById('level1-feedback');
    
    feedback.classList.add('show', isCorrect ? 'green' : 'red');
    feedback.innerHTML = isCorrect ?
        '<strong>✓ Correct!</strong><br>Good job! This verb makes sense in this context.' :
        '<strong>Try another option</strong><br>That verb doesn\'t fit as well. Think about what action makes the most sense.';

    if (isCorrect) {
        level1State.current++;
        document.getElementById('level1-next').classList.remove('hidden');
    }
    document.getElementById('level1-submit').disabled = true;
});

document.getElementById('level1-next').addEventListener('click', () => {
    if (level1State.current >= level1State.total) {
        document.getElementById('level1-container').classList.add('hidden');
        document.getElementById('level2-container').classList.remove('hidden');
        document.getElementById('stage1-level-indicator').textContent = 'Level 2 of 2';
        initLevel2();
    } else {
        loadLevel1Question();
    }
});

// ========================================
// STAGE 1 - LEVEL 2
// ========================================

function initLevel2() {
    level2State = { current: 0, total: 10, questions: [] };
    loadLevel2Question();
}

function loadLevel2Question() {
    const vocabulary = JSON.parse(localStorage.getItem('vocabulary'));
    const q = level2State.current + 1;
    
    document.getElementById('level2-question-num').textContent = `Question ${q} of ${level2State.total}`;
    document.getElementById('level2-progress').style.width = `${(q / level2State.total) * 100}%`;

    const subject = randomChoice(vocabulary);
    const object = randomChoice(vocabulary.filter(w => w !== subject));
    const correctVerbs = shuffle(SAMPLE_VERBS.logical).slice(0, 2);
    const wrongVerbs = shuffle(SAMPLE_VERBS.logical.filter(v => !correctVerbs.includes(v))).slice(0, 2);
    const allVerbs = shuffle([...correctVerbs, ...wrongVerbs]);

    document.getElementById('level2-subject').textContent = subject;
    document.getElementById('level2-subject').classList.remove('loading');
    document.getElementById('level2-object').textContent = object;
    document.getElementById('level2-object').classList.remove('loading');

    const optionsContainer = document.getElementById('level2-options');
    optionsContainer.innerHTML = '';
    allVerbs.forEach(verb => {
        const option = document.createElement('div');
        option.className = 'verb-option';
        option.textContent = verb;
        option.dataset.verb = verb;
        option.dataset.correct = correctVerbs.includes(verb) ? 'true' : 'false';
        option.addEventListener('click', () => toggleLevel2Option(option));
        optionsContainer.appendChild(option);
    });

    level2State.questions.push({ subject, object, correct: correctVerbs });
    document.getElementById('level2-feedback').classList.remove('show', 'green', 'yellow');
    document.getElementById('level2-submit').disabled = true;
    document.getElementById('level2-next').classList.add('hidden');
}

function toggleLevel2Option(option) {
    option.classList.toggle('selected');
    const anySelected = document.querySelectorAll('#level2-options .verb-option.selected').length > 0;
    document.getElementById('level2-submit').disabled = !anySelected;
}

document.getElementById('level2-submit').addEventListener('click', () => {
    const selected = Array.from(document.querySelectorAll('#level2-options .verb-option.selected'));
    if (selected.length === 0) return;

    const currentQuestion = level2State.questions[level2State.current];
    const selectedVerbs = selected.map(el => el.dataset.verb);
    const correctVerbs = currentQuestion.correct;

    const allCorrect = correctVerbs.every(v => selectedVerbs.includes(v)) && selectedVerbs.every(v => correctVerbs.includes(v));
    
    const feedback = document.getElementById('level2-feedback');
    feedback.classList.add('show', allCorrect ? 'green' : 'yellow');
    
    if (allCorrect) {
        feedback.innerHTML = '<strong>✓ Excellent!</strong><br>You found all the correct verbs! This shows cognitive flexibility.';
    } else {
        const foundCount = selectedVerbs.filter(v => correctVerbs.includes(v)).length;
        feedback.innerHTML = `<strong>Good try!</strong><br>You found ${foundCount} of ${correctVerbs.length} correct verbs. The correct answers were: ${correctVerbs.join(', ')}`;
    }

    level2State.current++;
    document.getElementById('level2-submit').disabled = true;
    
    if (level2State.current >= level2State.total) {
        document.getElementById('stage2-continue').classList.remove('hidden');
    } else {
        document.getElementById('level2-next').classList.remove('hidden');
    }
});

document.getElementById('level2-next').addEventListener('click', () => {
    loadLevel2Question();
});

document.getElementById('stage2-continue').addEventListener('click', () => {
    showStage2();
});

// ========================================
// STAGE 2 - LEVELS 3-6 (AI EVALUATION)
// ========================================

async function generateAIPair() {
    const vocabulary = JSON.parse(localStorage.getItem('vocabulary'));
    
    const prompt = `From these vocabulary words: ${vocabulary.join(', ')}

Select TWO NOUNS that form a semantically meaningful subject-object pair.

CRITICAL RULES:
- Subject must be a NOUN (person, place, or thing)
- Object must be a NOUN (person, place, or thing)
- Use ONLY words from the vocabulary list
- Create a pair that makes sense together

Respond ONLY with valid JSON (no markdown, no backticks):
{"subject": "noun1", "object": "noun2"}`;

    const response = await callAnthropicAPI({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 150,
        messages: [{ role: 'user', content: prompt }]
    });

    // Parse JSON from response
    const cleaned = response.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
}

async function evaluateSVO(subject, verb, object) {
    const svo = `${subject} ${verb} ${object}`;
    
    const prompt = `Classify this SVO: "${svo}"

GREEN = Logical, literal, physically possible, conventional
YELLOW = Metaphorical, creative, abstract, personification
RED = Nonsensical, impossible, contradictory

CRITICAL: Metaphorical language = YELLOW (not GREEN)

Respond ONLY with valid JSON (no markdown, no backticks):
{
  "color": "GREEN|YELLOW|RED",
  "feedback": "brief explanation (1-2 sentences)"
}`;

    const response = await callAnthropicAPI({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        messages: [{ role: 'user', content: prompt }]
    });

    const cleaned = response.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
}

function initStage2Level3() {
    stage2State = { currentLevel: 3, current: 0, total: 10, questions: [], usedPairs: [] };
    loadStage2Question();
}

async function loadStage2Question() {
    const q = stage2State.current + 1;
    
    document.getElementById('stage2-question-num').textContent = `Question ${q} of ${stage2State.total}`;
    document.getElementById('stage2-progress').style.width = `${(q / stage2State.total) * 100}%`;

    // Show loading
    document.getElementById('stage2-subject').textContent = '...';
    document.getElementById('stage2-subject').classList.add('loading');
    document.getElementById('stage2-object').textContent = '...';
    document.getElementById('stage2-object').classList.add('loading');
    document.getElementById('stage2-verb-input').value = '';
    document.getElementById('stage2-verb-input').disabled = true;

    try {
        const pair = await generateAIPair();
        
        document.getElementById('stage2-subject').textContent = pair.subject;
        document.getElementById('stage2-subject').classList.remove('loading');
        document.getElementById('stage2-object').textContent = pair.object;
        document.getElementById('stage2-object').classList.remove('loading');
        document.getElementById('stage2-verb-input').disabled = false;
        
        stage2State.questions.push(pair);
    } catch (error) {
        alert('Error loading question: ' + error.message);
    }

    document.getElementById('stage2-feedback').classList.remove('show', 'green', 'yellow', 'red');
    document.getElementById('stage2-submit').disabled = true;
    document.getElementById('stage2-next').classList.add('hidden');
}

document.getElementById('stage2-verb-input').addEventListener('input', (e) => {
    document.getElementById('stage2-submit').disabled = !e.target.value.trim();
});

document.getElementById('stage2-submit').addEventListener('click', async () => {
    const verb = document.getElementById('stage2-verb-input').value.trim();
    if (!verb) return;

    const currentQ = stage2State.questions[stage2State.current];
    const feedback = document.getElementById('stage2-feedback');
    
    feedback.innerHTML = '⏳ Evaluating...';
    feedback.classList.add('show');
    document.getElementById('stage2-submit').disabled = true;

    try {
        const result = await evaluateSVO(currentQ.subject, verb, currentQ.object);
        
        feedback.classList.remove('green', 'yellow', 'red');
        feedback.classList.add(result.color.toLowerCase());
        
        const icons = { GREEN: '✓', YELLOW: '🌟', RED: '⚠️' };
        feedback.innerHTML = `<strong>${icons[result.color]} ${result.color}</strong><br>${result.feedback}`;
        
        stage2State.current++;
        
        if (stage2State.current >= stage2State.total) {
            document.getElementById('transition-continue').classList.remove('hidden');
        } else {
            document.getElementById('stage2-next').classList.remove('hidden');
        }
    } catch (error) {
        feedback.classList.add('red');
        feedback.innerHTML = `<strong>Error</strong><br>${error.message}`;
    }
});

document.getElementById('stage2-next').addEventListener('click', () => {
    loadStage2Question();
});

document.getElementById('transition-continue').addEventListener('click', () => {
    showTransition();
});

// ========================================
// TRANSITION MODULE
// ========================================

document.querySelectorAll('#quiz-options .verb-option').forEach(option => {
    option.addEventListener('click', function() {
        const isCorrect = this.dataset.answer === 'true';
        const feedback = document.getElementById('quiz-feedback');
        
        feedback.classList.add('show', isCorrect ? 'green' : 'yellow');
        feedback.innerHTML = isCorrect ?
            '<strong>✓ Correct!</strong><br>Resonance is about emotional and intellectual impact. "Music heals wounds" creates a strong emotional connection.' :
            '<strong>Not quite!</strong><br>While there are elements of other dimensions, Resonance is strongest here - it\'s about the emotional healing metaphor.';
        
        if (isCorrect) {
            document.getElementById('stage3-continue').classList.remove('hidden');
        }
    });
});

document.getElementById('stage3-continue').addEventListener('click', () => {
    showStage3();
});

// ========================================
// STAGE 3 - FREE CREATIVITY
// ========================================

function initStage3() {
    const vocabulary = JSON.parse(localStorage.getItem('vocabulary'));
    const savedSVOs = JSON.parse(localStorage.getItem('stage3SVOs') || '[]');
    stage3State.svos = savedSVOs;
    
    // Populate dropdowns
    const subjectSelect = document.getElementById('stage3-subject');
    const objectSelect = document.getElementById('stage3-object');
    
    subjectSelect.innerHTML = '<option value="">Select subject...</option>';
    objectSelect.innerHTML = '<option value="">Select object...</option>';
    
    vocabulary.forEach(word => {
        subjectSelect.innerHTML += `<option value="${word}">${word}</option>`;
        objectSelect.innerHTML += `<option value="${word}">${word}</option>`;
    });
    
    updateStage3Display();
}

async function evaluateCORE(subject, verb, object) {
    const svo = `${subject} ${verb} ${object}`;
    
    const prompt = `Evaluate this SVO using C.O.R.E. framework: "${svo}"

Score each dimension 1-10:
- Cognitive Flexibility: multiple interpretations?
- Originality: how unexpected?
- Resonance: emotional/intellectual impact?
- Elaboration: depth and layers?

Respond ONLY with valid JSON (no markdown, no backticks):
{
  "cognitive": 7,
  "originality": 8,
  "resonance": 6,
  "elaboration": 7,
  "overall": 7.0,
  "feedback": {
    "cognitive": "brief explanation",
    "originality": "brief explanation",
    "resonance": "brief explanation",
    "elaboration": "brief explanation"
  }
}`;

    const response = await callAnthropicAPI({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 500,
        messages: [{ role: 'user', content: prompt }]
    });

    const cleaned = response.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
}

document.getElementById('stage3-create').addEventListener('click', async () => {
    const subject = document.getElementById('stage3-subject').value;
    const verb = document.getElementById('stage3-verb').value.trim();
    const object = document.getElementById('stage3-object').value;
    
    if (!subject || !verb || !object) {
        alert('Please fill in all fields!');
        return;
    }
    
    if (stage3State.svos.length >= stage3State.maxAllowed) {
        alert(`Maximum ${stage3State.maxAllowed} SVOs allowed.`);
        return;
    }

    const btn = document.getElementById('stage3-create');
    btn.disabled = true;
    btn.textContent = 'Evaluating...';

    try {
        const scores = await evaluateCORE(subject, verb, object);
        
        const svo = {
            id: Date.now(),
            subject,
            verb,
            object,
            scores,
            timestamp: new Date().toISOString()
        };
        
        stage3State.svos.push(svo);
        localStorage.setItem('stage3SVOs', JSON.stringify(stage3State.svos));
        
        // Clear inputs
        document.getElementById('stage3-subject').value = '';
        document.getElementById('stage3-verb').value = '';
        document.getElementById('stage3-object').value = '';
        
        updateStage3Display();
    } catch (error) {
        alert('Error evaluating SVO: ' + error.message);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Create & Evaluate';
    }
});

function updateStage3Display() {
    const historyDiv = document.getElementById('stage3-history');
    
    if (stage3State.svos.length === 0) {
        historyDiv.innerHTML = '<p style="text-align: center; color: var(--text-medium);">No SVOs created yet. Start creating!</p>';
        document.getElementById('stage4-continue').classList.add('hidden');
        return;
    }
    
    historyDiv.innerHTML = stage3State.svos.map((svo, idx) => `
        <div class="svo-history-item" onclick="showScoreModal(${svo.id})">
            <div class="svo-text">${svo.subject} ${svo.verb} ${svo.object}</div>
            <div class="score-grid">
                <div class="score-item">
                    <div class="score-label">C</div>
                    <div class="score-value">${svo.scores.cognitive}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">O</div>
                    <div class="score-value">${svo.scores.originality}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">R</div>
                    <div class="score-value">${svo.scores.resonance}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">E</div>
                    <div class="score-value">${svo.scores.elaboration}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">Overall</div>
                    <div class="score-value">${svo.scores.overall.toFixed(1)}</div>
                </div>
            </div>
        </div>
    `).join('');
    
    if (stage3State.svos.length >= stage3State.minRequired) {
        document.getElementById('stage4-continue').classList.remove('hidden');
    }
}

function showScoreModal(svoId) {
    const svo = stage3State.svos.find(s => s.id === svoId);
    if (!svo) return;
    
    document.getElementById('modal-svo-text').textContent = `"${svo.subject} ${svo.verb} ${svo.object}"`;
    
    document.getElementById('modal-score-details').innerHTML = `
        <h3>Cognitive Flexibility: ${svo.scores.cognitive}/10</h3>
        <p>${svo.scores.feedback.cognitive}</p>
        
        <h3 style="margin-top: 1.5rem;">Originality: ${svo.scores.originality}/10</h3>
        <p>${svo.scores.feedback.originality}</p>
        
        <h3 style="margin-top: 1.5rem;">Resonance: ${svo.scores.resonance}/10</h3>
        <p>${svo.scores.feedback.resonance}</p>
        
        <h3 style="margin-top: 1.5rem;">Elaboration: ${svo.scores.elaboration}/10</h3>
        <p>${svo.scores.feedback.elaboration}</p>
        
        <h3 style="margin-top: 1.5rem;">Overall Score: ${svo.scores.overall.toFixed(1)}/10</h3>
    `;
    
    document.getElementById('score-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('score-modal').classList.add('hidden');
}

document.getElementById('stage4-continue').addEventListener('click', () => {
    showStage4();
});

// ========================================
// STAGE 4 - REVISION
// ========================================

function initStage4() {
    const savedRevisions = JSON.parse(localStorage.getItem('stage4Revisions') || '[]');
    stage4State.revisions = savedRevisions;
    stage4State.selectedSVO = null;
    
    const vocabulary = JSON.parse(localStorage.getItem('vocabulary'));
    
    // Populate selection
    const selectionDiv = document.getElementById('stage4-selection');
    selectionDiv.innerHTML = stage3State.svos.map(svo => `
        <div class="svo-history-item" data-svo-id="${svo.id}" onclick="selectSVOForRevision(${svo.id})">
            <div class="svo-text">${svo.subject} ${svo.verb} ${svo.object}</div>
            <div style="color: var(--text-medium); margin-top: 0.5rem;">Overall Score: ${svo.scores.overall.toFixed(1)}/10</div>
        </div>
    `).join('');
    
    // Populate dropdowns
    const subjectSelect = document.getElementById('stage4-subject');
    const objectSelect = document.getElementById('stage4-object');
    
    subjectSelect.innerHTML = '';
    objectSelect.innerHTML = '';
    
    vocabulary.forEach(word => {
        subjectSelect.innerHTML += `<option value="${word}">${word}</option>`;
        objectSelect.innerHTML += `<option value="${word}">${word}</option>`;
    });
    
    updateStage4Progress();
}

function selectSVOForRevision(svoId) {
    // Remove previous selection
    document.querySelectorAll('#stage4-selection .svo-history-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Select new
    const selectedItem = document.querySelector(`[data-svo-id="${svoId}"]`);
    if (selectedItem) {
        selectedItem.classList.add('selected');
        stage4State.selectedSVO = stage3State.svos.find(s => s.id === svoId);
        document.getElementById('stage4-revise-btn').disabled = false;
    }
}

document.getElementById('stage4-revise-btn').addEventListener('click', () => {
    if (!stage4State.selectedSVO) return;
    
    const svo = stage4State.selectedSVO;
    
    // Show revision panel
    document.getElementById('stage4-revision-panel').classList.remove('hidden');
    document.getElementById('stage4-comparison').classList.add('hidden');
    
    // Display original
    document.getElementById('stage4-original-display').innerHTML = `
        <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 12px; border: 2px solid var(--border);">
            <h3>Original SVO:</h3>
            <div class="svo-text">"${svo.subject} ${svo.verb} ${svo.object}"</div>
            <div class="score-grid" style="margin-top: 1rem;">
                <div class="score-item">
                    <div class="score-label">C</div>
                    <div class="score-value">${svo.scores.cognitive}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">O</div>
                    <div class="score-value">${svo.scores.originality}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">R</div>
                    <div class="score-value">${svo.scores.resonance}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">E</div>
                    <div class="score-value">${svo.scores.elaboration}</div>
                </div>
                <div class="score-item">
                    <div class="score-label">Overall</div>
                    <div class="score-value">${svo.scores.overall.toFixed(1)}</div>
                </div>
            </div>
            <p style="margin-top: 1rem; color: var(--text-medium);">Why it scored this way: Think about how you can improve the originality and impact.</p>
        </div>
    `;
    
    // Set default values
    document.getElementById('stage4-subject').value = svo.subject;
    document.getElementById('stage4-verb').value = '';
    document.getElementById('stage4-object').value = svo.object;
});

document.getElementById('stage4-back').addEventListener('click', () => {
    document.getElementById('stage4-revision-panel').classList.add('hidden');
    stage4State.selectedSVO = null;
    document.getElementById('stage4-revise-btn').disabled = true;
});

document.getElementById('stage4-evaluate').addEventListener('click', async () => {
    const subject = document.getElementById('stage4-subject').value;
    const verb = document.getElementById('stage4-verb').value.trim();
    const object = document.getElementById('stage4-object').value;
    
    if (!verb) {
        alert('Please enter a verb!');
        return;
    }

    const btn = document.getElementById('stage4-evaluate');
    btn.disabled = true;
    btn.textContent = 'Evaluating...';

    try {
        const newScores = await evaluateCORE(subject, verb, object);
        
        const revision = {
            originalId: stage4State.selectedSVO.id,
            original: stage4State.selectedSVO,
            revised: {
                subject,
                verb,
                object,
                scores: newScores
            },
            improvement: newScores.overall - stage4State.selectedSVO.scores.overall
        };
        
        stage4State.revisions.push(revision);
        localStorage.setItem('stage4Revisions', JSON.stringify(stage4State.revisions));
        
        showComparison(revision);
        updateStage4Progress();
    } catch (error) {
        alert('Error evaluating revision: ' + error.message);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Evaluate Revision';
    }
});

function showComparison(revision) {
    const comparisonDiv = document.getElementById('stage4-comparison');
    comparisonDiv.classList.remove('hidden');
    
    const improvementIcon = revision.improvement > 0 ? '📈' : revision.improvement < 0 ? '📉' : '➡️';
    const improvementClass = revision.improvement > 0 ? 'improved' : '';
    
    comparisonDiv.innerHTML = `
        <div class="card">
            <h2>Comparison Results</h2>
            <div class="comparison-container">
                <div class="comparison-side">
                    <h3>Original</h3>
                    <div class="svo-text">"${revision.original.subject} ${revision.original.verb} ${revision.original.object}"</div>
                    <div class="score-grid" style="margin-top: 1rem;">
                        <div class="score-item">
                            <div class="score-label">C</div>
                            <div class="score-value">${revision.original.scores.cognitive}</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">O</div>
                            <div class="score-value">${revision.original.scores.originality}</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">R</div>
                            <div class="score-value">${revision.original.scores.resonance}</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">E</div>
                            <div class="score-value">${revision.original.scores.elaboration}</div>
                        </div>
                    </div>
                    <div style="margin-top: 1rem; font-size: 1.2rem; font-weight: 600;">Overall: ${revision.original.scores.overall.toFixed(1)}/10</div>
                </div>
                
                <div class="comparison-side ${improvementClass}">
                    <h3>Revised</h3>
                    <div class="svo-text">"${revision.revised.subject} ${revision.revised.verb} ${revision.revised.object}"</div>
                    <div class="score-grid" style="margin-top: 1rem;">
                        <div class="score-item">
                            <div class="score-label">C</div>
                            <div class="score-value">${revision.revised.scores.cognitive}</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">O</div>
                            <div class="score-value">${revision.revised.scores.originality}</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">R</div>
                            <div class="score-value">${revision.revised.scores.resonance}</div>
                        </div>
                        <div class="score-item">
                            <div class="score-label">E</div>
                            <div class="score-value">${revision.revised.scores.elaboration}</div>
                        </div>
                    </div>
                    <div style="margin-top: 1rem; font-size: 1.2rem; font-weight: 600;">Overall: ${revision.revised.scores.overall.toFixed(1)}/10</div>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 2rem; padding: 1.5rem; background: ${revision.improvement > 0 ? '#ecfdf5' : '#fef3c7'}; border-radius: 12px;">
                <h3>${improvementIcon} Improvement: ${revision.improvement > 0 ? '+' : ''}${revision.improvement.toFixed(1)} points</h3>
                ${revision.improvement > 0 ? '<p style="margin-top: 0.5rem; color: var(--text-medium);">Great work! You successfully improved your SVO.</p>' : '<p style="margin-top: 0.5rem; color: var(--text-medium);">Keep experimenting - sometimes revisions take multiple tries!</p>'}
            </div>
            
            <div class="button-group">
                <button onclick="resetRevisionPanel()">Revise Another</button>
            </div>
        </div>
    `;
}

function resetRevisionPanel() {
    document.getElementById('stage4-revision-panel').classList.add('hidden');
    document.getElementById('stage4-comparison').classList.add('hidden');
    stage4State.selectedSVO = null;
    document.getElementById('stage4-revise-btn').disabled = true;
    document.querySelectorAll('#stage4-selection .svo-history-item').forEach(item => {
        item.classList.remove('selected');
    });
}

function updateStage4Progress() {
    const progressText = document.getElementById('stage4-progress-text');
    progressText.textContent = `Revisions completed: ${stage4State.revisions.length}/${stage4State.minRequired}`;
    
    if (stage4State.revisions.length >= stage4State.minRequired) {
        document.getElementById('stage4-dashboard').classList.remove('hidden');
    }
}

document.getElementById('stage4-dashboard').addEventListener('click', () => {
    alert('🎉 Congratulations!\n\nYou\'ve completed the C.O.R.E. Vocabulary Builder!\n\nYour journey:\n• Mastered 15 vocabulary words\n• Created ' + stage3State.svos.length + ' original SVOs\n• Completed ' + stage4State.revisions.length + ' revisions\n\nIn Phase 2, this will show a full dashboard with analytics!');
});

// ========================================
// INITIALIZE
// ========================================

// Check if returning user
const savedVocab = localStorage.getItem('vocabulary');
if (savedVocab) {
    selectedVocabulary = JSON.parse(savedVocab);
    // Could auto-resume if desired
}
