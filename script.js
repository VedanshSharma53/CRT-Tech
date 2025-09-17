// Global variables
let examData = {};
let allQuestions = [];
let filteredQuestions = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadExamData();
});

// Load exam data from JSON file
async function loadExamData() {
    try {
        const response = await fetch('exam_data.json');
        examData = await response.json();
        console.log('Exam data loaded:', examData);
        
        initializeApp();
    } catch (error) {
        console.error('Error loading exam data:', error);
        document.querySelector('.main-content').innerHTML = 
            '<div class="container"><div class="error">Error loading exam data. Please check that exam_data.json exists.</div></div>';
    }
}

// Initialize application components
function initializeApp() {
    allQuestions = examData.MCQ_Questions.rows;
    filteredQuestions = [...allQuestions];
    
    populateFilters();
    displayQuestions();
    loadCodingProblems();
    loadCheatSheet();
}

// Tab switching functionality
function switchTab(tabName) {
    // Remove active class from all tabs and sections
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
    
    // Add active class to clicked tab and corresponding section
    event.target.classList.add('active');
    document.getElementById(tabName + '-section').classList.add('active');
}

// Populate filter dropdowns
function populateFilters() {
    // Subject filter for questions
    const subjectFilter = document.getElementById('subjectFilter');
    const subjects = [...new Set(allQuestions.map(q => q.Subject))];
    subjects.forEach(subject => {
        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        subjectFilter.appendChild(option);
    });
    
    // Category filter for cheat sheet
    const categoryFilter = document.getElementById('categoryFilter');
    const categories = [...new Set(examData.Cheat_Sheet.rows.map(item => item.Category))];
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// Display questions with answers and explanations
function displayQuestions() {
    const container = document.getElementById('questionsContainer');
    
    container.innerHTML = filteredQuestions.map((question, index) => {
        const options = ['A', 'B', 'C', 'D'];
        const correctAnswer = question['Correct Answer'];
        
        const optionsHtml = options.map(option => {
            const optionText = question[`Option ${option}`];
            if (!optionText || optionText.trim() === '') return '';
            
            const isCorrect = option === correctAnswer;
            return `
                <div class="answer-option ${isCorrect ? 'correct' : ''}">
                    <div class="option-letter">${option}</div>
                    <div>${optionText}</div>
                </div>
            `;
        }).join('');
        
        return `
            <div class="question-card">
                <div class="question-header">
                    <div class="question-number">Q${index + 1}</div>
                    <div class="question-subject-badge">${question.Subject}</div>
                </div>
                
                <div class="question-text">${question.Question}</div>
                
                <div class="answer-options">
                    ${optionsHtml}
                </div>
                
                <div class="correct-answer">
                    <div class="correct-answer-label">
                        <i class="fas fa-check-circle"></i> Correct Answer: ${correctAnswer}
                    </div>
                </div>
                
                ${question.Explanation ? `
                    <div class="explanation">
                        <div class="explanation-label">
                            <i class="fas fa-lightbulb"></i> Explanation
                        </div>
                        <div class="explanation-text">${question.Explanation}</div>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

// Filter questions by subject
function filterQuestions() {
    const selectedSubject = document.getElementById('subjectFilter').value;
    const searchTerm = document.getElementById('searchBox').value.toLowerCase();
    
    filteredQuestions = allQuestions.filter(question => {
        const matchesSubject = selectedSubject === 'all' || question.Subject === selectedSubject;
        const matchesSearch = searchTerm === '' || 
            question.Question.toLowerCase().includes(searchTerm) ||
            question.Subject.toLowerCase().includes(searchTerm);
        
        return matchesSubject && matchesSearch;
    });
    
    displayQuestions();
}

// Search questions
function searchQuestions() {
    filterQuestions();
}

// Load coding problems with Java solutions
function loadCodingProblems() {
    const container = document.getElementById('codingProblemsContainer');
    const problems = examData.Coding_Questions.rows;
    
    container.innerHTML = problems.map((problem, index) => `
        <div class="coding-problem">
            <div class="problem-header">
                <div class="problem-title">Problem ${index + 1}: ${problem.Problem}</div>
                <div class="difficulty-badge difficulty-${problem.Difficulty}">${problem.Difficulty}</div>
            </div>
            
            <div class="problem-description">${problem.Description}</div>
            
            ${problem.Example ? `
                <div style="background: #f0f8ff; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 3px solid #2196F3;">
                    <strong style="color: #2196F3;"><i class="fas fa-play-circle"></i> Example:</strong><br>
                    <code style="background: white; padding: 10px; border-radius: 4px; display: block; margin-top: 8px;">${problem.Example}</code>
                </div>
            ` : ''}
            
            <div class="problem-details">
                <div class="detail-item">
                    <div class="detail-label"><i class="fas fa-clock"></i> Time Complexity</div>
                    <div>${problem['Time Complexity']}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label"><i class="fas fa-memory"></i> Space Complexity</div>
                    <div>${problem['Space Complexity']}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label"><i class="fas fa-tags"></i> Tags</div>
                    <div>${problem.Tags}</div>
                </div>
            </div>
            
            ${problem['Optimized Solution'] ? `
                <div style="margin-top: 20px;">
                    <div style="background: #e8f5e8; padding: 15px; border-radius: 8px; border-left: 3px solid #4CAF50;">
                        <strong style="color: #4CAF50; margin-bottom: 10px; display: block;">
                            <i class="fas fa-code"></i> Java Solution:
                        </strong>
                        <pre style="background: #1e1e1e; color: #d4d4d4; padding: 15px; border-radius: 8px; overflow-x: auto; margin: 0; font-family: 'Courier New', monospace; line-height: 1.4;"><code>${problem['Optimized Solution']}</code></pre>
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// Filter coding problems by difficulty
function filterCodingProblems() {
    const selectedDifficulty = document.getElementById('difficultyFilter').value;
    const problems = document.querySelectorAll('.coding-problem');
    
    problems.forEach(problem => {
        const difficulty = problem.querySelector('.difficulty-badge').textContent;
        if (selectedDifficulty === 'all' || difficulty === selectedDifficulty) {
            problem.style.display = 'block';
        } else {
            problem.style.display = 'none';
        }
    });
}

// Load cheat sheet
function loadCheatSheet() {
    const container = document.getElementById('cheatsheetContainer');
    const cheatSheet = examData.Cheat_Sheet.rows;
    
    container.innerHTML = cheatSheet.map(item => `
        <div class="cheat-item">
            <div class="cheat-category">${item.Category}</div>
            <div class="cheat-concept">${item.Concept}</div>
            <div class="cheat-details">${item.Details}</div>
        </div>
    `).join('');
}

// Filter cheat sheet by category
function filterCheatSheet() {
    const selectedCategory = document.getElementById('categoryFilter').value;
    const items = document.querySelectorAll('.cheat-item');
    
    items.forEach(item => {
        const category = item.querySelector('.cheat-category').textContent;
        if (selectedCategory === 'all' || category === selectedCategory) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}