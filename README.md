# CRT Exam Preparation Hub 🎓

A comprehensive web-based study interface for your CRT (Campus Recruitment Training) exam preparation.

## Features

### 📝 Interactive Quiz Mode
- Multiple choice questions from your Excel data
- Subject-wise filtering (Java, MySQL, DSA, OS, CN)
- Real-time scoring and progress tracking
- Review mode with explanations
- Timer and performance analytics

### 📚 Study Materials
- Organized study plan with daily focus areas
- Exam summary with time allocations
- Subject-wise breakdown and difficulty levels

### 💻 Coding Problems
- Programming challenges with solutions
- Difficulty-based filtering (Easy/Medium/Hard)
- Time and space complexity analysis
- Expandable solution views
- Tag-based categorization

### 📅 Study Schedule
- Daily practice schedule
- MCQ and coding focus areas
- Time duration recommendations

### 📋 Quick Reference Cheat Sheet
- Category-wise concepts (Java, MySQL, DSA, etc.)
- Quick lookup for key concepts
- Filterable by technology/subject

## How to Use

### Option 1: Quick Start
1. Open PowerShell in the project folder
2. Run: `python start_server.py`
3. Your browser will automatically open to `http://localhost:8000`

### Option 2: Manual Start
1. Open the `index.html` file directly in your browser
2. Ensure all files are in the same folder

## File Structure
```
CRT-Tech/
├── index.html          # Main web interface
├── styles.css          # Styling and responsive design
├── script.js           # Interactive functionality
├── exam_data.json      # Processed exam data
├── start_server.py     # Local web server
├── analyze_excel.py    # Data extraction script
└── CRT_Exam_Preparation.xlsx  # Original data source
```

## Study Tips

### Quiz Mode
- Start with **Review Mode** to familiarize yourself with questions
- Use **Subject Filters** to focus on weak areas
- Take **timed quizzes** to simulate exam conditions
- Review explanations for incorrect answers

### Coding Practice
- Begin with **Easy** problems to build confidence
- Focus on **Time/Space Complexity** understanding
- Practice **daily** as per the schedule
- Understand the **solution patterns**

### Study Schedule
- Follow the **daily plan** systematically
- Allocate time as suggested in the schedule
- Balance between **MCQs** and **coding practice**
- Use the **cheat sheet** for quick reviews

## Progress Tracking
- Your quiz progress is shown in the header
- Individual section completion is tracked
- Use results to identify improvement areas

## Technical Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for running local server)
- Internet connection (for loading Font Awesome icons)

## Data Source
All content is extracted from your `CRT_Exam_Preparation.xlsx` file containing:
- 50 MCQ questions across 5 subjects
- 10 coding problems with solutions
- Structured study plan and schedule
- Quick reference materials

## Troubleshooting

### If the quiz doesn't load:
- Ensure `exam_data.json` exists in the same folder
- Check browser console for errors
- Try refreshing the page

### If server won't start:
- Make sure port 8000 is available
- Try running: `python -m http.server 8000`
- Check firewall settings

## Good Luck! 🍀
Make the most of this study hub and ace your CRT exam! Remember to practice consistently and review your weak areas regularly.