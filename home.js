// MindGarden - Mental Health Micro-Journal
// Main Application JavaScript

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const loadingQuote = document.getElementById('loadingQuote');
const crisisBanner = document.getElementById('crisisBanner');
const crisisMessage = document.getElementById('crisisMessage');
const showResourcesBtn = document.getElementById('showResourcesBtn');
const currentDate = document.getElementById('currentDate');
const userGreeting = document.getElementById('userGreeting');
const currentMoodIndicator = document.getElementById('currentMoodIndicator');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const navLinks = document.querySelectorAll('.mobile-nav a, .bottom-nav a');
const sections = document.querySelectorAll('.dashboard-section');
const moodOptions = document.querySelectorAll('.mood-option');
const moodIntensity = document.getElementById('moodIntensity');
const intensityValue = document.getElementById('intensityValue');
const moodTags = document.querySelectorAll('.mood-tag');
const saveMoodBtn = document.getElementById('saveMoodBtn');
const journalEntry = document.getElementById('journalEntry');
const entryTitle = document.getElementById('entryTitle');
const wordCount = document.getElementById('wordCount');
const promptBtn = document.getElementById('promptBtn');
const promptText = document.getElementById('promptText');
const focusModeBtn = document.getElementById('focusModeBtn');
const voiceEntryBtn = document.getElementById('voiceEntryBtn');
const clearEntryBtn = document.getElementById('clearEntryBtn');
const saveEntryBtn = document.getElementById('saveEntryBtn');
const userName = document.getElementById('userName');
const streakCount = document.getElementById('streakCount');
const monthEntries = document.getElementById('monthEntries');
const avgMood = document.getElementById('avgMood');
const totalWords = document.getElementById('totalWords');
const breathingTool = document.getElementById('breathingTool');
const gratitudeTool = document.getElementById('gratitudeTool');
const affirmationTool = document.getElementById('affirmationTool');
const soundsTool = document.getElementById('soundsTool');
const breathingModal = document.getElementById('breathingModal');
const breathingModalClose = document.getElementById('breathingModalClose');
const affirmationModal = document.getElementById('affirmationModal');
const affirmationModalClose = document.getElementById('affirmationModalClose');
const gratitudeSuccessModal = document.getElementById('gratitudeSuccessModal');
const gratitudeModalClose = document.getElementById('gratitudeModalClose');
const notificationToast = document.getElementById('notificationToast');
const toastMessage = document.getElementById('toastMessage');
const moodCheckPrompt = document.getElementById('moodCheckPrompt');
const breathingCircle = document.getElementById('breathingCircle');
const breathingText = document.getElementById('breathingText');
const breathingTimer = document.getElementById('breathingTimer');
const startBreathingBtn = document.getElementById('startBreathingBtn');
const pauseBreathingBtn = document.getElementById('pauseBreathingBtn');
const breathingDuration = document.getElementById('breathingDuration');
const affirmationText = document.getElementById('affirmationText');
const newAffirmationBtn = document.getElementById('newAffirmationBtn');
const saveAffirmationBtn = document.getElementById('saveAffirmationBtn');
const viewGardenBtn = document.getElementById('viewGardenBtn');
const gratitude1 = document.getElementById('gratitude1');
const gratitude2 = document.getElementById('gratitude2');
const gratitude3 = document.getElementById('gratitude3');
const saveGratitudeBtn = document.getElementById('saveGratitudeBtn');
const totalGratitude = document.getElementById('totalGratitude');
const gratitudeStreak = document.getElementById('gratitudeStreak');
const gratitudeImpact = document.getElementById('gratitudeImpact');
const gratitudeFlowers = document.getElementById('gratitudeFlowers');

// State
let journalEntries = [];
let moodEntries = [];
let gratitudeEntries = [];
let currentMood = null;
let selectedTags = [];
let isBreathingActive = false;
let breathingInterval;
let currentBreathingStep = 0;
let breathingSteps = ['Breathe In', 'Hold', 'Breathe Out', 'Hold'];
let breathingTimes = [4, 4, 4, 4];
let breathingTimeLeft = 4;
let user = {
    name: 'Friend',
    streak: 0,
    lastEntryDate: null
};

// Quotes for loading screen
const loadingQuotes = [
    "The journey of a thousand miles begins with a single step.",
    "You are not a drop in the ocean. You are the entire ocean in a drop.",
    "The only way out is through.",
    "Be gentle with yourself. You're doing the best you can.",
    "Your feelings are valid, and they matter.",
    "Healing is not linear. It's okay to have good days and bad days.",
    "You don't have to control your thoughts. You just have to stop letting them control you.",
    "The present moment is filled with joy and happiness. If you are attentive, you will see it.",
    "You are allowed to be both a masterpiece and a work in progress simultaneously.",
    "Small steps every day lead to big results."
];

// Writing prompts
const writingPrompts = [
    "What's one small thing you're grateful for today?",
    "What emotion are you feeling most strongly right now?",
    "What's something that made you smile today?",
    "What's a challenge you're facing, and how can you be kind to yourself about it?",
    "What's something you're looking forward to?",
    "What's a boundary you need to set or respect today?",
    "What does your inner child need to hear right now?",
    "What's one thing you'd like to let go of?",
    "What's a small act of self-care you can do today?",
    "What's something you've learned about yourself recently?"
];

// Affirmations
const affirmations = [
    "You are doing your best, and that is enough.",
    "You are worthy of love and belonging.",
    "Your feelings are valid and important.",
    "You have survived 100% of your worst days.",
    "Progress, not perfection.",
    "You are stronger than you think.",
    "It's okay to ask for help.",
    "You are allowed to take up space.",
    "Your peace is more important than drama.",
    "You are becoming the person you want to be.",
    "One step at a time is all it takes.",
    "You are capable of handling whatever comes your way.",
    "You deserve happiness and peace.",
    "Your mind is a garden. Your thoughts are the seeds.",
    "You are exactly where you need to be."
];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Set random loading quote
    const randomQuote = loadingQuotes[Math.floor(Math.random() * loadingQuotes.length)];
    loadingQuote.textContent = `"${randomQuote}"`;
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
    
    // Set current date
    updateDate();
    
    // Set user greeting based on time of day
    setUserGreeting();
    
    // Load saved data from localStorage
    loadUserData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update stats
    updateStats();
    
    // Show welcome message
    setTimeout(() => {
        showToast(`Welcome back, ${user.name}! Ready to check in?`, 'info');
    }, 1000);
    
    // Schedule mood check prompt
    setTimeout(() => {
        showMoodCheckPrompt();
    }, 5000);
});

// Update date display
function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    currentDate.textContent = now.toLocaleDateString('en-US', options);
    
    // Check if user has an entry today
    const today = now.toDateString();
    const hasEntryToday = journalEntries.some(entry => 
        new Date(entry.date).toDateString() === today
    );
    
    if (!hasEntryToday && user.lastEntryDate !== today) {
        // Reset streak if they missed yesterday
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        if (user.lastEntryDate !== yesterday.toDateString()) {
            user.streak = 0;
        }
    }
}

// Set user greeting based on time
function setUserGreeting() {
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) greeting = "Good morning";
    else if (hour < 17) greeting = "Good afternoon";
    else greeting = "Good evening";
    
    userGreeting.textContent = greeting;
    userName.textContent = user.name;
}

// Load user data from localStorage
function loadUserData() {
    // Load user info
    const savedUser = localStorage.getItem('mindgarden_user');
    if (savedUser) {
        user = JSON.parse(savedUser);
    }
    
    // Load journal entries
    const savedEntries = localStorage.getItem('mindgarden_entries');
    if (savedEntries) {
        journalEntries = JSON.parse(savedEntries);
    }
    
    // Load mood entries
    const savedMoods = localStorage.getItem('mindgarden_moods');
    if (savedMoods) {
        moodEntries = JSON.parse(savedMoods);
        
        // Set current mood if today has one
        const today = new Date().toDateString();
        const todayMood = moodEntries.find(mood => 
            new Date(mood.date).toDateString() === today
        );
        
        if (todayMood) {
            currentMood = todayMood.mood;
            updateMoodIndicator(currentMood);
        }
    }
    
    // Load gratitude entries
    const savedGratitude = localStorage.getItem('mindgarden_gratitude');
    if (savedGratitude) {
        gratitudeEntries = JSON.parse(savedGratitude);
    }
}

// Save user data to localStorage
function saveUserData() {
    localStorage.setItem('mindgarden_user', JSON.stringify(user));
    localStorage.setItem('mindgarden_entries', JSON.stringify(journalEntries));
    localStorage.setItem('mindgarden_moods', JSON.stringify(moodEntries));
    localStorage.setItem('mindgarden_gratitude', JSON.stringify(gratitudeEntries));
}

// Set up event listeners
function setupEventListeners() {
    // Mobile menu
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });
    
    mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section id
            let targetId;
            if (this.id.includes('mobile') || this.id.includes('bottom')) {
                targetId = this.id.replace('mobile', '').replace('bottom', '').replace('Link', 'Section');
            }
            
            // Update active nav link
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
                navLink.parentElement?.classList?.remove('active');
            });
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(targetId).classList.add('active');
            
            // Close mobile menu if open
            mobileMenu.classList.remove('active');
            
            // Update page title
            updatePageTitle(targetId);
        });
    });
    
    // Mood selection
    moodOptions.forEach(option => {
        option.addEventListener('click', function() {
            moodOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            currentMood = this.getAttribute('data-mood');
            updateMoodIndicator(currentMood);
            
            // Update theme based on mood
            document.body.className = '';
            document.body.classList.add(`mood-${currentMood}`);
        });
    });
    
    // Mood intensity slider
    moodIntensity.addEventListener('input', function() {
        intensityValue.textContent = this.value;
    });
    
    // Mood tags
    moodTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagValue = this.getAttribute('data-tag');
            if (this.classList.contains('selected')) {
                this.classList.remove('selected');
                selectedTags = selectedTags.filter(t => t !== tagValue);
            } else {
                this.classList.add('selected');
                selectedTags.push(tagValue);
            }
        });
    });
    
    // Save mood
    saveMoodBtn.addEventListener('click', saveMood);
    
    // Word count for journal
    journalEntry.addEventListener('input', function() {
        const words = this.value.trim().split(/\s+/).filter(word => word.length > 0);
        wordCount.textContent = words.length;
    });
    
    // Writing prompt
    promptBtn.addEventListener('click', getNewPrompt);
    
    // Focus mode
    focusModeBtn.addEventListener('click', toggleFocusMode);
    
    // Voice entry (simulated)
    voiceEntryBtn.addEventListener('click', function() {
        showToast("Voice entry is not supported in this demo. Try typing instead!", 'info');
    });
    
    // Clear entry
    clearEntryBtn.addEventListener('click', function() {
        if (journalEntry.value.trim() || entryTitle.value.trim()) {
            if (confirm('Are you sure you want to clear this entry?')) {
                journalEntry.value = '';
                entryTitle.value = '';
                wordCount.textContent = '0';
                showToast('Entry cleared', 'info');
            }
        }
    });
    
    // Save entry
    saveEntryBtn.addEventListener('click', saveJournalEntry);
    
    // Wellness tools
    breathingTool.addEventListener('click', () => {
        breathingModal.classList.add('active');
        mobileMenu.classList.remove('active');
    });
    
    gratitudeTool.addEventListener('click', () => {
        document.getElementById('bottomGratitudeLink').click();
        mobileMenu.classList.remove('active');
    });
    
    affirmationTool.addEventListener('click', () => {
        getNewAffirmation();
        affirmationModal.classList.add('active');
        mobileMenu.classList.remove('active');
    });
    
    soundsTool.addEventListener('click', () => {
        showToast('Calming sounds feature coming soon!', 'info');
    });
    
    // Modal closes
    breathingModalClose.addEventListener('click', () => {
        breathingModal.classList.remove('active');
        stopBreathingExercise();
    });
    
    affirmationModalClose.addEventListener('click', () => {
        affirmationModal.classList.remove('active');
    });
    
    gratitudeModalClose.addEventListener('click', () => {
        gratitudeSuccessModal.classList.remove('active');
    });
    
    // Breathing exercise
    startBreathingBtn.addEventListener('click', toggleBreathingExercise);
    pauseBreathingBtn.addEventListener('click', toggleBreathingExercise);
    
    // Affirmation buttons
    newAffirmationBtn.addEventListener('click', getNewAffirmation);
    saveAffirmationBtn.addEventListener('click', () => {
        showToast('Affirmation saved to your collection!', 'success');
    });
    
    // Garden view
    viewGardenBtn.addEventListener('click', () => {
        gratitudeSuccessModal.classList.remove('active');
        document.getElementById('bottomGratitudeLink').click();
    });
    
    // Save gratitude
    saveGratitudeBtn.addEventListener('click', saveGratitudeEntry);
    
    // Crisis resources
    showResourcesBtn.addEventListener('click', () => {
        crisisBanner.classList.remove('show');
        document.getElementById('bottomResourcesLink').click();
    });
    
    // Check for crisis keywords periodically
    setInterval(checkForCrisisKeywords, 30000);
    
    // Auto-save journal entry every 30 seconds
    setInterval(autoSaveJournalEntry, 30000);
    
    // Check-in reminder every 2 hours
    setInterval(() => {
        if (Math.random() > 0.5) { // 50% chance
            showMoodCheckPrompt();
        }
    }, 2 * 60 * 60 * 1000);
}

// Update mood indicator
function updateMoodIndicator(mood) {
    const moodEmojis = {
        'excited': '🤩',
        'happy': '😊',
        'calm': '😌',
        'neutral': '😐',
        'tired': '😴',
        'sad': '😔',
        'anxious': '😰',
        'angry': '😠'
    };
    
    currentMoodIndicator.innerHTML = moodEmojis[mood] || '😊';
    currentMoodIndicator.style.backgroundColor = getMoodColor(mood, 0.2);
    currentMoodIndicator.style.color = getMoodColor(mood);
}

// Get color for mood
function getMoodColor(mood, opacity = 1) {
    const colors = {
        'excited': '#f6e05e',
        'happy': '#48bb78',
        'calm': '#4299e1',
        'neutral': '#a0aec0',
        'tired': '#4fd1c7',
        'sad': '#9f7aea',
        'anxious': '#ed8936',
        'angry': '#f56565'
    };
    
    const color = colors[mood] || '#667eea';
    
    if (opacity === 1) return color;
    
    // Convert hex to rgba
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

// Save mood entry
function saveMood() {
    if (!currentMood) {
        showToast('Please select a mood first', 'error');
        return;
    }
    
    const moodEntry = {
        id: Date.now(),
        date: new Date().toISOString(),
        mood: currentMood,
        intensity: parseInt(moodIntensity.value),
        tags: [...selectedTags],
        notes: '' // Could add notes field later
    };
    
    // Remove any existing mood entry for today
    const today = new Date().toDateString();
    moodEntries = moodEntries.filter(mood => 
        new Date(mood.date).toDateString() !== today
    );
    
    moodEntries.push(moodEntry);
    saveUserData();
    
    // Update current mood indicator
    updateMoodIndicator(currentMood);
    
    // Show success
    showToast(`Mood recorded: ${currentMood}`, 'success');
    
    // Reset selection
    moodOptions.forEach(opt => opt.classList.remove('selected'));
    moodTags.forEach(tag => tag.classList.remove('selected'));
    moodIntensity.value = 5;
    intensityValue.textContent = '5';
    currentMood = null;
    selectedTags = [];
    document.body.className = '';
    
    // Update stats
    updateStats();
}

// Get new writing prompt
function getNewPrompt() {
    const randomPrompt = writingPrompts[Math.floor(Math.random() * writingPrompts.length)];
    promptText.textContent = randomPrompt;
    
    // Animate prompt change
    promptText.style.opacity = '0';
    promptText.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        promptText.textContent = randomPrompt;
        promptText.style.opacity = '1';
        promptText.style.transform = 'translateY(0)';
    }, 300);
    
    showToast('New prompt loaded!', 'info');
}

// Toggle focus mode
function toggleFocusMode() {
    document.body.classList.toggle('focus-mode');
    const isFocusMode = document.body.classList.contains('focus-mode');
    focusModeBtn.innerHTML = isFocusMode ? 
        '<i class="fas fa-compress"></i>' : 
        '<i class="fas fa-expand"></i>';
    focusModeBtn.title = isFocusMode ? 'Exit Focus Mode' : 'Focus Mode';
    
    showToast(isFocusMode ? 'Focus mode enabled' : 'Focus mode disabled', 'info');
}

// Save journal entry
function saveJournalEntry() {
    const title = entryTitle.value.trim();
    const content = journalEntry.value.trim();
    
    if (!content) {
        showToast('Please write something first', 'error');
        return;
    }
    
    const entry = {
        id: Date.now(),
        date: new Date().toISOString(),
        title: title || 'Untitled Entry',
        content: content,
        mood: currentMood,
        wordCount: content.split(/\s+/).filter(word => word.length > 0).length,
        tags: [...selectedTags]
    };
    
    // Check if entry for today already exists
    const today = new Date().toDateString();
    const existingIndex = journalEntries.findIndex(e => 
        new Date(e.date).toDateString() === today
    );
    
    if (existingIndex !== -1) {
        // Update existing entry
        journalEntries[existingIndex] = entry;
        showToast('Entry updated successfully', 'success');
    } else {
        // Add new entry
        journalEntries.unshift(entry);
        showToast('Entry saved successfully', 'success');
        
        // Update streak
        updateStreak();
    }
    
    saveUserData();
    
    // Clear form
    if (existingIndex === -1) {
        journalEntry.value = '';
        entryTitle.value = '';
        wordCount.textContent = '0';
    }
    
    // Update stats
    updateStats();
}

// Auto-save journal entry
function autoSaveJournalEntry() {
    const content = journalEntry.value.trim();
    
    if (content && content.length > 10) {
        const autoSaveEntry = {
            id: 'autosave_' + Date.now(),
            date: new Date().toISOString(),
            title: entryTitle.value.trim() || 'Auto-saved Draft',
            content: content,
            mood: currentMood,
            wordCount: content.split(/\s+/).filter(word => word.length > 0).length,
            tags: [...selectedTags],
            isAutosave: true
        };
        
        // Save to localStorage separately
        localStorage.setItem('mindgarden_autosave', JSON.stringify(autoSaveEntry));
        
        // Show subtle indication
        saveEntryBtn.innerHTML = '<i class="fas fa-save"></i> Auto-saved';
        setTimeout(() => {
            saveEntryBtn.innerHTML = '<i class="fas fa-bookmark"></i> Save Reflection';
        }, 1000);
    }
}

// Update streak
function updateStreak() {
    const today = new Date().toDateString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (user.lastEntryDate === yesterday.toDateString()) {
        user.streak++;
    } else if (user.lastEntryDate !== today) {
        user.streak = 1;
    }
    
    user.lastEntryDate = today;
    saveUserData();
    updateStats();
}

// Update stats display
function updateStats() {
    // Streak
    streakCount.textContent = user.streak;
    
    // Entries this month
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const monthEntriesCount = journalEntries.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate.getMonth() === thisMonth && 
               entryDate.getFullYear() === thisYear;
    }).length;
    monthEntries.textContent = monthEntriesCount;
    
    // Average mood (simplified)
    if (moodEntries.length > 0) {
        const moodValues = {
            'excited': 10,
            'happy': 8,
            'calm': 7,
            'neutral': 5,
            'tired': 4,
            'sad': 3,
            'anxious': 2,
            'angry': 1
        };
        
        const avg = moodEntries.reduce((sum, mood) => {
            return sum + (moodValues[mood.mood] || 5);
        }, 0) / moodEntries.length;
        
        avgMood.textContent = avg.toFixed(1);
    }
    
    // Total words
    const total = journalEntries.reduce((sum, entry) => sum + entry.wordCount, 0);
    totalWords.textContent = total.toLocaleString();
    
    // Gratitude stats
    totalGratitude.textContent = gratitudeEntries.length;
    
    // Gratitude streak (simplified)
    let gratitudeStreakCount = 0;
    let currentDate = new Date();
    
    for (let i = 0; i < 30; i++) {
        const dateStr = currentDate.toDateString();
        const hasGratitude = gratitudeEntries.some(entry => 
            new Date(entry.date).toDateString() === dateStr
        );
        
        if (hasGratitude) {
            gratitudeStreakCount++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }
    
    gratitudeStreak.textContent = gratitudeStreakCount;
    
    // Gratitude impact (simplified)
    const impact = Math.min(100, Math.floor(gratitudeEntries.length * 2));
    gratitudeImpact.textContent = `${impact}%`;
    
    // Render gratitude flowers
    renderGratitudeFlowers();
}

// Toggle breathing exercise
function toggleBreathingExercise() {
    if (isBreathingActive) {
        stopBreathingExercise();
    } else {
        startBreathingExercise();
    }
}

// Start breathing exercise
function startBreathingExercise() {
    isBreathingActive = true;
    startBreathingBtn.style.display = 'none';
    pauseBreathingBtn.style.display = 'inline-flex';
    
    breathingTimeLeft = breathingTimes[currentBreathingStep];
    breathingText.textContent = breathingSteps[currentBreathingStep];
    breathingTimer.textContent = breathingTimeLeft;
    
    breathingInterval = setInterval(() => {
        breathingTimeLeft--;
        breathingTimer.textContent = breathingTimeLeft;
        
        if (breathingTimeLeft <= 0) {
            currentBreathingStep = (currentBreathingStep + 1) % 4;
            breathingTimeLeft = breathingTimes[currentBreathingStep];
            breathingText.textContent = breathingSteps[currentBreathingStep];
            
            // Update step visualization
            document.querySelectorAll('.step').forEach((step, index) => {
                if (index === currentBreathingStep) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        }
    }, 1000);
}

// Stop breathing exercise
function stopBreathingExercise() {
    isBreathingActive = false;
    startBreathingBtn.style.display = 'inline-flex';
    pauseBreathingBtn.style.display = 'none';
    
    if (breathingInterval) {
        clearInterval(breathingInterval);
    }
    
    // Reset steps
    currentBreathingStep = 0;
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index === 0) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Get new affirmation
function getNewAffirmation() {
    const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    
    // Animate affirmation change
    affirmationText.style.opacity = '0';
    affirmationText.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        affirmationText.textContent = randomAffirmation;
        affirmationText.style.opacity = '1';
        affirmationText.style.transform = 'scale(1)';
    }, 300);
}

// Save gratitude entry
function saveGratitudeEntry() {
    const items = [
        gratitude1.value.trim(),
        gratitude2.value.trim(),
        gratitude3.value.trim()
    ].filter(item => item.length > 0);
    
    if (items.length === 0) {
        showToast('Please enter at least one gratitude item', 'error');
        return;
    }
    
    const gratitudeEntry = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: items,
        favorite: false
    };
    
    gratitudeEntries.unshift(gratitudeEntry);
    saveUserData();
    
    // Clear inputs
    gratitude1.value = '';
    gratitude2.value = '';
    gratitude3.value = '';
    
    // Show success modal
    gratitudeSuccessModal.classList.add('active');
    
    // Update stats
    updateStats();
}

// Render gratitude flowers
function renderGratitudeFlowers() {
    gratitudeFlowers.innerHTML = '';
    
    // Show only last 12 entries
    const recentEntries = gratitudeEntries.slice(0, 12);
    
    if (recentEntries.length === 0) {
        gratitudeFlowers.innerHTML = `
            <div class="empty-gratitude">
                <i class="fas fa-seedling"></i>
                <p>Your gratitude garden is waiting to bloom!</p>
            </div>
        `;
        return;
    }
    
    const flowerIcons = ['🌸', '🌺', '🌷', '🌼', '💐', '🌻', '🌹', '🥀', '🌱', '🍃'];
    
    recentEntries.forEach((entry, index) => {
        const flower = document.createElement('div');
        flower.className = 'flower-item';
        flower.style.animationDelay = `${index * 0.1}s`;
        
        const randomIcon = flowerIcons[Math.floor(Math.random() * flowerIcons.length)];
        const randomItem = entry.items[Math.floor(Math.random() * entry.items.length)];
        
        const date = new Date(entry.date);
        const dateStr = date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
        });
        
        flower.innerHTML = `
            <div class="flower-icon">${randomIcon}</div>
            <div class="flower-text">${randomItem}</div>
            <div class="flower-date">${dateStr}</div>
        `;
        
        flower.addEventListener('click', () => {
            showGratitudeDetails(entry);
        });
        
        gratitudeFlowers.appendChild(flower);
    });
}

// Show gratitude details
function showGratitudeDetails(entry) {
    const date = new Date(entry.date);
    const dateStr = date.toLocaleDateString('en-US', { 
        weekday: 'long',
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    const itemsHtml = entry.items.map(item => 
        `<li>${item}</li>`
    ).join('');
    
    showToast(`Gratitude from ${dateStr}: ${entry.items[0]}`, 'info');
}

// Check for crisis keywords
function checkForCrisisKeywords() {
    const content = journalEntry.value.toLowerCase();
    const crisisKeywords = [
        'suicide', 'kill myself', 'end it all', 'want to die',
        'helpless', 'hopeless', 'worthless', 'no reason to live',
        'crisis', 'emergency', 'help me', 'cant go on'
    ];
    
    const hasCrisisKeyword = crisisKeywords.some(keyword => 
        content.includes(keyword)
    );
    
    if (hasCrisisKeyword && !crisisBanner.classList.contains('show')) {
        showCrisisBanner();
    }
}

// Show crisis banner
function showCrisisBanner() {
    crisisMessage.textContent = "You're not alone. Help is available 24/7.";
    crisisBanner.classList.add('show');
    
    // Auto-hide after 30 seconds
    setTimeout(() => {
        crisisBanner.classList.remove('show');
    }, 30000);
}

// Show mood check prompt
function showMoodCheckPrompt() {
    if (moodCheckPrompt.classList.contains('show')) return;
    
    moodCheckPrompt.classList.add('show');
    
    // Add event listeners to quick moods
    document.querySelectorAll('.quick-mood').forEach(mood => {
        mood.addEventListener('click', function() {
            const moodValue = this.getAttribute('data-mood');
            quickMoodCheck(moodValue);
        });
    });
    
    // Close button
    document.querySelector('.btn-close-prompt').addEventListener('click', () => {
        moodCheckPrompt.classList.remove('show');
    });
    
    // Auto-hide after 60 seconds
    setTimeout(() => {
        moodCheckPrompt.classList.remove('show');
    }, 60000);
}

// Quick mood check
function quickMoodCheck(mood) {
    const moodMap = {
        'good': 'happy',
        'okay': 'neutral',
        'tough': 'sad'
    };
    
    currentMood = moodMap[mood] || 'neutral';
    
    const moodEntry = {
        id: Date.now(),
        date: new Date().toISOString(),
        mood: currentMood,
        intensity: mood === 'good' ? 8 : mood === 'okay' ? 5 : 3,
        tags: ['quick-check'],
        notes: 'Quick check-in'
    };
    
    moodEntries.push(moodEntry);
    saveUserData();
    updateMoodIndicator(currentMood);
    
    moodCheckPrompt.classList.remove('show');
    showToast(`Thanks for checking in! ${mood === 'good' ? 'Great to hear!' : 'Sending you care.'}`, 'success');
    updateStats();
}

// Show toast notification
function showToast(message, type = 'info') {
    toastMessage.textContent = message;
    
    // Set icon based on type
    const icon = notificationToast.querySelector('i');
    switch(type) {
        case 'success':
            icon.className = 'fas fa-check-circle';
            notificationToast.style.background = 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)';
            break;
        case 'error':
            icon.className = 'fas fa-exclamation-circle';
            notificationToast.style.background = 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)';
            break;
        case 'info':
            icon.className = 'fas fa-info-circle';
            notificationToast.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            break;
    }
    
    notificationToast.classList.add('show');
    
    setTimeout(() => {
        notificationToast.classList.remove('show');
    }, 3000);
}

// Update page title
function updatePageTitle(sectionId) {
    const titles = {
        'homeSection': 'Today\'s Journal',
        'moodSection': 'Mood Trends',
        'gratitudeSection': 'Gratitude Garden',
        'reflectionsSection': 'Reflection Archive',
        'resourcesSection': 'Wellness Resources',
        'settingsSection': 'Settings'
    };
    
    document.title = `MindGarden | ${titles[sectionId] || 'Your Mental Health Micro-Journal'}`;
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveJournalEntry();
    }
    
    // Ctrl/Cmd + B for breathing
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        breathingModal.classList.add('active');
    }
    
    // Ctrl/Cmd + P for prompt
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        getNewPrompt();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        breathingModal.classList.remove('active');
        affirmationModal.classList.remove('active');
        gratitudeSuccessModal.classList.remove('active');
        mobileMenu.classList.remove('active');
        moodCheckPrompt.classList.remove('show');
    }
});

// Export data function (simplified)
function exportData() {
    const data = {
        user: user,
        entries: journalEntries,
        moods: moodEntries,
        gratitude: gratitudeEntries,
        exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `mindgarden-backup-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showToast('Data exported successfully!', 'success');
}

// Import data function (simplified)
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // Validate data structure
            if (data.user && data.entries) {
                if (confirm('This will replace your current data. Continue?')) {
                    user = data.user;
                    journalEntries = data.entries;
                    moodEntries = data.moods || [];
                    gratitudeEntries = data.gratitude || [];
                    
                    saveUserData();
                    updateStats();
                    showToast('Data imported successfully!', 'success');
                }
            } else {
                showToast('Invalid data file', 'error');
            }
        } catch (err) {
            showToast('Error reading file', 'error');
        }
    };
    reader.readAsText(file);
}

// Add export/import buttons in settings
document.addEventListener('DOMContentLoaded', function() {
    // This would be added to the settings section
    setTimeout(() => {
        const dataTab = document.querySelector('[data-tab="data"]');
        if (dataTab) {
            // Add export/import functionality here
        }
    }, 1000);
});