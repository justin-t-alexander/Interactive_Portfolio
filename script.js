// Terminal command system
const commands = {
    help: () => `Available commands:
  about     - Learn more about me
  skills    - View my technical skills  
  projects  - Browse my projects
  contact   - Get my contact information
  resume    - View/download my resume
  clear     - Clear terminal
  help      - Show this help message`,
    
    about: () => {
        showSection('about');
        return 'Opening about section...';
    },
    
    clear: () => {
        const outputs = terminalContent.querySelectorAll('.terminal-output');
        outputs.forEach((output, index) => {
            if (index > 0) output.remove();
        });
        return '';
    }
};

// Get DOM elements
const terminalInput = document.getElementById('terminal-input');
const terminalContent = document.getElementById('terminal-content');

// Handle terminal input
terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.trim().toLowerCase();
        const output = document.createElement('div');
        output.className = 'terminal-output';
        
        // Show command
        output.innerHTML = `<span class="prompt">guest@portfolio:~$</span> <span class="command">${this.value}</span>\n`;
        
        // Execute command
        if (commands[command]) {
            output.innerHTML += commands[command]();
        } else if (command === '') {
            output.innerHTML += '';
        } else {
            output.innerHTML += `Command not found: ${command}\nType 'help' for available commands.`;
        }
        
        // Add to terminal
        const inputContainer = terminalContent.querySelector('.terminal-input-container');
        terminalContent.insertBefore(output, inputContainer);
        
        // Clear input and scroll to bottom
        this.value = '';
        terminalContent.scrollTop = terminalContent.scrollHeight;
    }
});

// Function to show sections

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Auto-completion feature

terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const input = this.value.toLowerCase();
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            this.value = matches[0];
        } else if (matches.length > 1) {
            // Show available completions
            const output = document.createElement('div');
            output.className = 'terminal-output';
            output.innerHTML = `Possible completions: ${matches.join(', ')}`;
            
            const inputContainer = terminalContent.querySelector('.terminal-input-container');
            terminalContent.insertBefore(output, inputContainer);
        }
    }
});

// Command history navigation

let commandHistory = [];
let historyIndex = -1;

terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            this.value = commandHistory[commandHistory.length - 1 - historyIndex] || '';
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            this.value = commandHistory[commandHistory.length - 1 - historyIndex] || '';
        } else {
            historyIndex = -1;
            this.value = '';
        }
    } else if (e.key === 'Enter' && this.value.trim()) {
        commandHistory.push(this.value.trim());
        historyIndex = -1;
    }
});

function matrixEffect() {
    const matrixContainer = document.createElement('div');
    matrixContainer.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: #000; z-index: 10000; overflow: hidden; pointer-events: none;
    `;
    
    document.body.appendChild(matrixContainer);
    
    const chars = '01アイウエオカキクケコ';
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    
    matrixContainer.appendChild(canvas);
    
    
    // Matrix rain logic here...
    const columns = Math.floor(window.innerWidth / 20);
    const drops = [];
    
    // Initialize drops array - one drop per column
    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    
    function drawMatrix() {
        // Create trailing effect by drawing semi-transparent black rectangle
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Set text style
        ctx.fillStyle = '#00ff88';
        ctx.font = '15px monospace';
        
        // Draw characters
        for (let i = 0; i < drops.length; i++) {
            // Pick random character
            const text = chars[Math.floor(Math.random() * chars.length)];
            
            // Draw the character
            ctx.fillText(text, i * 20, drops[i] * 20);
            
            // Reset drop to top randomly or when it reaches bottom
            if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            // Move drop down
            drops[i]++;
        }
    }
    
    // Start animation
    const matrixInterval = setInterval(drawMatrix, 35);
    
    // Remove after 3 seconds
    setTimeout(() => {
        clearInterval(matrixInterval);
        matrixContainer.style.opacity = '0';
        matrixContainer.style.transition = 'opacity 1s ease';
        setTimeout(() => {
            if (document.body.contains(matrixContainer)) {
                document.body.removeChild(matrixContainer);
            }
        }, 1000);
    }, 3000);
}





// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out';
        }
    });
}, { threshold: 0.1 });

// Observe elements
document.querySelectorAll('.info-card, .content-section').forEach(el => {
    observer.observe(el);
});