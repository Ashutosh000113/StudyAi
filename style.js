document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeNavigation();
    initializeCursorTrail();
    initializePlannerForm();
    initializeTaskManager();
    initializeCalendar();
    initializePomodoroTimer();
    initializeAnalytics();
    initializeFAQ();
    initializeContactForm();
    initializeTestimonials();
    initializeLeaderboard();
    initializeNotes();
    initializeScrollAnimations();
    initializeThemeToggle();
    initializeHamburgerMenu();
    initializeFocusMode();
    initializeChatbot();
    loadAllData();
});

function initializeParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        const duration = Math.random() * 15 + 10;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);
    }
}

function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

    window.addEventListener('scroll', () => {
        updateActiveNav();
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                updateActiveNav();
            }
        });
    });
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

function initializeHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container')) {
            navLinks.classList.remove('active');
        }
    });
}

function initializeCursorTrail() {
    const trail = document.getElementById('cursor-trail');
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        trail.style.left = mouseX + 'px';
        trail.style.top = mouseY + 'px';
        trail.style.display = 'block';
    });

    document.addEventListener('mouseleave', () => {
        trail.style.display = 'none';
    });
}

function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.style.animation || 'fadeInUp 0.8s ease-out forwards';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-tilt]').forEach(el => {
        observer.observe(el);
        addTiltEffect(el);
    });
}

function addTiltEffect(element) {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
}

function initializePlannerForm() {
    const form = document.getElementById('plannerForm');
    const timeButtons = document.querySelectorAll('.time-btn');
    let selectedTime = null;

    timeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            timeButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedTime = btn.dataset.time;
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const subject = form.querySelector('input[placeholder="e.g., Mathematics"]').value;
        const topic = form.querySelector('input[placeholder="e.g., Calculus"]').value;
        const knowledge = form.querySelector('select[required]').value;
        const hours = form.querySelectorAll('input[type="number"]')[0].value;
        const examDate = form.querySelectorAll('input[type="date"]')[0].value;
        const priority = form.querySelectorAll('select[required]')[1].value;

        const resultContainer = document.getElementById('studyPlanResult');
        const loadingState = document.getElementById('loadingState');
        const planTimeline = document.getElementById('planTimeline');

        resultContainer.style.display = 'block';
        loadingState.style.display = 'flex';
        planTimeline.style.display = 'none';

        const messages = [
            'Analyzing syllabus...',
            'Calculating available study time...',
            'Optimizing learning sequence...',
            'Creating revision schedule...'
        ];

        for (let i = 0; i < messages.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 800));
            loadingState.querySelector('.loading-message').textContent = messages[i];
        }

        const timeline = generateStudyPlan(subject, topic, hours, examDate);
        
        loadingState.style.display = 'none';
        planTimeline.innerHTML = timeline;
        planTimeline.style.display = 'flex';
    });
}

function generateStudyPlan(subject, topic, hours, examDate) {
    
    const topics = [
        `${topic} - Fundamentals`,
        `${topic} - Practice Problems`,
        `${topic} - Advanced Concepts`,
        `${topic} - Mock Tests`,
        `${topic} - Revision`,
        `${topic} - Final Review`
    ];

    for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
        const dateStr = date.toLocaleDateString();

        const session1Start = '09:00';
        const session1End = '10:30';
        const session2Start = '14:00';
        const session2End = '15:30';
        const session3Start = '19:00';
        const session3End = '20:00';

        timeline += `
            <div class="timeline-day">
                <h4>${dayName} - ${dateStr}</h4>
                <div class="timeline-sessions">
                    <div class="session">${session1Start}-${session1End}: ${topics[i % topics.length]} - Study</div>
                    <div class="session">${session2Start}-${session2End}: Problem Solving Practice</div>
                    <div class="session">${session3Start}-${session3End}: ${i % 2 === 0 ? 'Quick Revision' : 'Quiz'}</div>
                </div>
            </div>
        `;
    }

    return timeline;
}

function initializeTaskManager() {
    const form = document.getElementById('taskForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('taskTitle').value;
        const subject = document.getElementById('taskSubject').value;
        const deadline = document.getElementById('taskDeadline').value;
        const priority = document.getElementById('taskPriority').value;

        const task = {
            id: Date.now(),
            title,
            subject,
            deadline,
            priority,
            completed: false
        };

        addTask(task);
        saveTasks();
        form.reset();
    });

    loadTasks();
}

function addTask(task) {
    const container = document.getElementById(`taskList${capitalizeFirst(task.priority)}`);
    
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.id = `task-${task.id}`;
    taskItem.draggable = true;

    const deadlineDate = new Date(task.deadline);
    const formattedDate = deadlineDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    taskItem.innerHTML = `
        <div class="task-header">
            <div class="task-title">${task.title}</div>
            <input type="checkbox" class="task-complete" ${task.completed ? 'checked' : ''}>
        </div>
        <div class="task-subject">${task.subject}</div>
        <div class="task-deadline">${formattedDate}</div>
        <div class="task-actions">
            <button class="task-btn" onclick="editTask(${task.id})">Edit</button>
            <button class="task-btn" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `;

    if (task.completed) {
        taskItem.classList.add('completed');
    }

    const checkbox = taskItem.querySelector('.task-complete');
    checkbox.addEventListener('change', () => {
        toggleTaskComplete(task.id);
    });

    container.appendChild(taskItem);

    taskItem.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('taskId', task.id);
    });
}

function toggleTaskComplete(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        refreshTasks();
    }
}

function deleteTask(id) {
    const tasks = getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    localStorage.setItem('tasks', JSON.stringify(filtered));
    refreshTasks();
}

function editTask(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);
    if (task) {
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskSubject').value = task.subject;
        document.getElementById('taskDeadline').value = task.deadline;
        document.getElementById('taskPriority').value = task.priority;
        deleteTask(id);
    }
}

function getTasks() {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('.task-item').forEach(item => {
        const title = item.querySelector('.task-title').textContent;
        const subject = item.querySelector('.task-subject').textContent;
        const completed = item.querySelector('.task-complete').checked;
        const id = parseInt(item.id.replace('task-', ''));
        
        const dateStr = item.querySelector('.task-deadline').textContent;
        
        tasks.push({ id, title, subject, deadline: dateStr, priority: 'high', completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = getTasks();
    tasks.forEach(task => addTask(task));
}

function refreshTasks() {
    document.querySelectorAll('.task-list').forEach(list => {
        list.innerHTML = '';
    });
    loadTasks();
}

function initializeCalendar() {
    let currentDate = new Date();
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        document.getElementById('monthYear').textContent = 
            currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const calendarDays = document.getElementById('calendarDays');
        calendarDays.innerHTML = '';

        const prevMonthDays = new Date(year, month, 0).getDate();
        for (let i = startingDayOfWeek - 1; i >= 0; i--) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.textContent = prevMonthDays - i;
            calendarDays.appendChild(day);
        }

        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const day = document.createElement('div');
            day.className = 'calendar-day';
            day.textContent = i;

            if (year === today.getFullYear() && month === today.getMonth() && i === today.getDate()) {
                day.classList.add('today');
            }

            if (i === 15) {
                day.classList.add('exam');
            }

            day.addEventListener('click', () => {
                alert(`Study session assigned for ${i}/${month + 1}/${year}`);
            });

            calendarDays.appendChild(day);
        }

        const totalCells = calendarDays.children.length;
        const remainingCells = 42 - totalCells;
        for (let i = 1; i <= remainingCells; i++) {
            const day = document.createElement('div');
            day.className = 'calendar-day other-month';
            day.textContent = i;
            calendarDays.appendChild(day);
        }
    }

    renderCalendar();

    prevBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
}

function initializePomodoroTimer() {
    let timeLeft = 25 * 60;
    let isRunning = false;
    let timerInterval = null;
    let isStudySession = true;

    const timerTime = document.getElementById('timerTime');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const studyDuration = document.getElementById('studyDuration');
    const breakDuration = document.getElementById('breakDuration');

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerTime.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        updateTimerCircle();
    }

    function updateTimerCircle() {
        const totalSeconds = isStudySession ? studyDuration.value * 60 : breakDuration.value * 60;
        const elapsedSeconds = totalSeconds - timeLeft;
        const progress = (elapsedSeconds / totalSeconds) * 565.48;
        document.querySelector('.timer-progress').style.strokeDashoffset = 565.48 - progress;
    }

    function startTimer() {
        if (!isRunning) {
            isRunning = true;
            startBtn.disabled = true;
            pauseBtn.disabled = false;

            timerInterval = setInterval(() => {
                if (timeLeft > 0) {
                    timeLeft--;
                    updateDisplay();
                } else {
                    clearInterval(timerInterval);
                    isRunning = false;
                    showTimerComplete();
                    
                    isStudySession = !isStudySession;
                    timeLeft = isStudySession ? studyDuration.value * 60 : breakDuration.value * 60;
                    updateDisplay();
                    
                    startBtn.disabled = false;
                    pauseBtn.disabled = true;
                }
            }, 1000);
        }
    }

    function pauseTimer() {
        isRunning = false;
        clearInterval(timerInterval);
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }

    function resetTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        isStudySession = true;
        timeLeft = studyDuration.value * 60;
        updateDisplay();
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }

    function showTimerComplete() {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj==');
        audio.play().catch(() => {});
        
        alert(isStudySession ? 'Break time is over! Get back to studying.' : 'Study session complete! Take a break.');
    }

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    studyDuration.addEventListener('change', () => {
        if (!isRunning) {
            timeLeft = studyDuration.value * 60;
            updateDisplay();
        }
    });

    updateDisplay();
}

function initializeFocusMode() {
    const focusModeBtn = document.getElementById('focusModeBtn');
    const focusModeOverlay = document.getElementById('focusModeOverlay');
    const focusClose = document.getElementById('focusClose');
    const soundBtns = document.querySelectorAll('.sound-btn');

    focusModeBtn.addEventListener('click', () => {
        focusModeOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    focusClose.addEventListener('click', () => {
        focusModeOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    soundBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            soundBtns.forEach(b => b.style.opacity = '0.5');
            btn.style.opacity = '1';
        });
    });
}

function initializeAnalytics() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                entry.target.setAttribute('data-animated', 'true');
                animateStats();
                animateCharts();
            }
        });
    }, { threshold: 0.5 });

    const analyticsSection = document.querySelector('.analytics');
    if (analyticsSection) {
        observer.observe(analyticsSection);
    }
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseFloat(stat.dataset.target);
        let current = 0;
        const increment = target / 50;
        
        const animate = () => {
            if (current < target) {
                current += increment;
                stat.textContent = current.toFixed(1);
                requestAnimationFrame(animate);
            } else {
                stat.textContent = target;
            }
        };
        
        animate();
    });
}

function animateCharts() {
    const subjectChart = document.getElementById('subjectChart');
    if (!subjectChart.innerHTML) {
        const subjects = [
            { name: 'Mathematics', hours: 18, total: 30 },
            { name: 'Physics', hours: 15, total: 30 },
            { name: 'Chemistry', hours: 12, total: 30 }
        ];

        subjectChart.innerHTML = subjects.map(subject => `
            <div class="subject-item">
                <div class="subject-name">
                    <span>${subject.name}</span>
                    <span>${subject.hours}h</span>
                </div>
                <div class="subject-bar">
                    <div class="subject-fill" style="width: ${(subject.hours / subject.total) * 100}%"></div>
                </div>
            </div>
        `).join('');
    }
}

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            faqItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = form.querySelectorAll('input, textarea');
        const isValid = Array.from(inputs).every(input => input.value.trim());

        const formMessage = document.getElementById('formMessage');
        
        if (isValid) {
            formMessage.textContent = '✓ Message sent successfully! We\'ll get back to you soon.';
            formMessage.className = 'form-message success';
            formMessage.style.display = 'block';
            
            form.reset();
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 3000);
        } else {
            formMessage.textContent = '✗ Please fill in all fields.';
            formMessage.className = 'form-message error';
            formMessage.style.display = 'block';
        }
    });
}

function initializeTestimonials() {
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    let currentIndex = 0;
    const totalCards = document.querySelectorAll('.testimonial-card').length;
    let autoplayInterval;

    function updateCarousel() {
        const offset = -currentIndex * 100;
        track.style.transform = `translateX(${offset}%)`;
        track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
        resetAutoplay();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
        resetAutoplay();
    }

    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    nextBtn?.addEventListener('click', nextSlide);
    prevBtn?.addEventListener('click', prevSlide);

    track?.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    track?.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
}

function initializeLeaderboard() {
    const leaderboardData = [
        { rank: 1, name: 'Ram', hours: 156, streak: 42, tasks: 98, achievements: 8 },
        { rank: 2, name: 'Abhishek', hours: 142, streak: 38, tasks: 85, achievements: 7 },
        { rank: 3, name: 'Ashutosh', hours: 128, streak: 35, tasks: 72, achievements: 6 },
        { rank: 4, name: 'Jahanvi', hours: 115, streak: 30, tasks: 68, achievements: 5 },
        { rank: 5, name: 'Priya', hours: 102, streak: 28, tasks: 54, achievements: 4 }
    ];

    const tbody = document.getElementById('leaderboardBody');
    if (tbody) {
        tbody.innerHTML = leaderboardData.map(entry => `
            <tr>
                <td><span class="rank">#${entry.rank}</span></td>
                <td>${entry.name}</td>
                <td>${entry.hours}h</td>
                <td>${entry.streak}d</td>
                <td>${entry.tasks}</td>
                <td>${entry.achievements}</td>
            </tr>
        `).join('');
    }
}

function initializeNotes() {
    const addNoteBtn = document.getElementById('addNoteBtn');
    const noteSearch = document.getElementById('noteSearch');
    const notesGrid = document.getElementById('notesGrid');

    addNoteBtn.addEventListener('click', () => {
        const notes = getNotes();
        const newNote = {
            id: Date.now(),
            title: 'New Note',
            content: 'Start typing...',
            tags: [],
            pinned: false,
            created: new Date().toLocaleDateString()
        };
        notes.push(newNote);
        saveNotes(notes);
        renderNotes(notes);
    });

    noteSearch.addEventListener('input', (e) => {
        const notes = getNotes();
        const filtered = notes.filter(note => 
            note.title.toLowerCase().includes(e.target.value.toLowerCase()) ||
            note.content.toLowerCase().includes(e.target.value.toLowerCase())
        );
        renderNotes(filtered);
    });

    renderNotes(getNotes());
}

function renderNotes(notes) {
    const notesGrid = document.getElementById('notesGrid');
    const pinnedNotes = notes.filter(n => n.pinned);
    const unpinnedNotes = notes.filter(n => !n.pinned);
    const sortedNotes = [...pinnedNotes, ...unpinnedNotes];

    notesGrid.innerHTML = sortedNotes.map(note => `
        <div class="note-card">
            <div class="note-header">
                <div class="note-title">${note.title}</div>
                <button onclick="togglePinNote(${note.id})" class="note-pinned" style="background: none; border: none; cursor: pointer; font-size: 1.2rem;">
                    ${note.pinned ? '📌' : '📍'}
                </button>
            </div>
            <div class="note-content">${note.content}</div>
            <div class="note-tags">
                ${note.tags.map(tag => `<span class="note-tag">${tag}</span>`).join('')}
            </div>
            <div class="note-date">${note.created}</div>
        </div>
    `).join('');
}

function getNotes() {
    const stored = localStorage.getItem('notes');
    return stored ? JSON.parse(stored) : [];
}

function saveNotes(notes) {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function togglePinNote(id) {
    const notes = getNotes();
    const note = notes.find(n => n.id === id);
    if (note) {
        note.pinned = !note.pinned;
        saveNotes(notes);
        renderNotes(notes);
    }
}

function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const isDark = localStorage.getItem('theme') === 'dark';

    if (isDark) {
        applyLightTheme();
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'dark') {
            localStorage.setItem('theme', 'light');
            applyDarkTheme();
            themeToggle.textContent = '🌙';
        } else {
            localStorage.setItem('theme', 'dark');
            applyLightTheme();
            themeToggle.textContent = '☀️';
        }
    });
}

function initializeChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotMinimize = document.getElementById('chatbotMinimize');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');

    const responses = {
        'hi': 'Hello! 👋 I\'m your StudyAI Assistant. How can I help you with your studies?',
        'hello': 'Hey there! 👋 What would you like to know about StudyAI?',
        'features': 'StudyAI offers: AI Study Planner, Task Manager, Focus Mode, Pomodoro Timer, Analytics, Achievement System, Study Notes, and more!',
        'planner': 'The AI Study Planner generates personalized study schedules based on your subject, available hours, and exam date.',
        'timer': 'The Pomodoro Timer helps you manage study sessions with 25-minute focus periods followed by breaks.',
        'focus': 'Focus Mode eliminates distractions with a clean interface and ambient sounds to boost concentration.',
        'task': 'Use the Task Manager to organize your study tasks by priority (High, Medium, Low) and track deadlines.',
        'analytics': 'Analytics shows your study patterns, progress metrics, daily hours, weekly progress, tasks completed, and streaks.',
        'notes': 'Create, organize, search, pin, and tag your study notes with color-coded subjects.',
        'achievement': 'Earn badges and achievements for milestones like 7-day streaks, 100 hours studied, and focus sessions completed.',
        'help': 'Ask me about: features, planner, timer, focus, task, analytics, notes, achievements, or anything about StudyAI!',
        'default': 'That\'s a great question! 🤔 Try asking about features, planner, timer, focus mode, or type "help" for more options.'
    };

    function addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
        
        const bubble = document.createElement('div');
        bubble.className = 'chatbot-bubble';
        bubble.textContent = text;
        
        messageDiv.appendChild(bubble);
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function getResponse(userInput) {
        const input = userInput.toLowerCase().trim();
        
        for (const key in responses) {
            if (input.includes(key)) {
                return responses[key];
            }
        }
        
        return responses['default'];
    }

    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('hidden');
        chatbotToggle.classList.toggle('hidden');
        
        if (!chatbotContainer.classList.contains('hidden') && chatbotMessages.children.length === 0) {
            setTimeout(() => {
                addMessage('Hello! 👋 I\'m your StudyAI Assistant. How can I help you today?', false);
            }, 300);
        }
    });

    chatbotMinimize.addEventListener('click', () => {
        chatbotContainer.classList.add('hidden');
        chatbotToggle.classList.remove('hidden');
    });

    function sendMessage() {
        const message = chatbotInput.value.trim();
        
        if (message) {
            addMessage(message, true);
            chatbotInput.value = '';
            
            setTimeout(() => {
                const response = getResponse(message);
                addMessage(response, false);
            }, 300);
        }
    }

    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function applyLightTheme() {
    document.documentElement.style.setProperty('--bg-dark', '#f8fafc');
    document.documentElement.style.setProperty('--bg-card', 'rgba(255, 255, 255, 0.7)');
    document.documentElement.style.setProperty('--text-primary', '#0f172a');
    document.documentElement.style.setProperty('--text-secondary', '#475569');
    document.documentElement.style.setProperty('--text-muted', '#94a3b8');
}

function applyDarkTheme() {
    document.documentElement.style.setProperty('--bg-dark', '#0f172a');
    document.documentElement.style.setProperty('--bg-card', 'rgba(15, 23, 42, 0.6)');
    document.documentElement.style.setProperty('--text-primary', '#f1f5f9');
    document.documentElement.style.setProperty('--text-secondary', '#cbd5e1');
    document.documentElement.style.setProperty('--text-muted', '#94a3b8');
}

const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function loadAllData() {
    loadTasks();
    renderNotes(getNotes());
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) {
        applyLightTheme();
    }
}

const svg = document.querySelector('.timer-circle');
if (svg && !svg.innerHTML.includes('defs')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.id = 'timerGradient';
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');
    
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#6366f1');
    
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#ec4899');
    
    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.appendChild(defs);
}

if (!CSS.supports('scroll-behavior', 'smooth')) {
    document.documentElement.style.scrollBehavior = 'auto';
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateActiveNav();
            ticking = false;
        });
        ticking = true;
    }
}, false);

const lazyElements = document.querySelectorAll('[data-lazy]');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                observer.unobserve(entry.target);
            }
        });
    });

    lazyElements.forEach(el => observer.observe(el));
}
