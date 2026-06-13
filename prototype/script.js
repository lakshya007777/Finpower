document.addEventListener('DOMContentLoaded', () => {
  // Navigation Logic
  const navItems = document.querySelectorAll('.nav-item');
  const viewSections = document.querySelectorAll('.view-section');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active nav
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Update view
      const targetId = item.getAttribute('data-target') + '-view';
      viewSections.forEach(section => {
        section.classList.remove('active');
        // Optional: you can add a hidden class if css display:none isn't enough
        section.style.display = section.id === targetId ? 'flex' : 'none';
      });
    });
  });

  // Open Tutor from Widget
  const openTutorWidget = document.getElementById('open-tutor-widget');
  const tutorNavItem = document.querySelector('[data-target="tutor"]');
  
  if(openTutorWidget) {
    openTutorWidget.addEventListener('click', () => {
      tutorNavItem.click();
    });
  }

  // Continue Learning Button
  const continueBtn = document.getElementById('continue-learning-btn');
  if(continueBtn) {
    continueBtn.addEventListener('click', () => {
      const learningNav = document.querySelector('[data-target="learning"]');
      if(learningNav) learningNav.click();
      alert("Redirecting to Module 3: Understanding Interest Rates...");
    });
  }

  // Chat Logic Simulation
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const chatMessages = document.getElementById('chat-messages');

  const addMessage = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('msg-content');
    contentDiv.textContent = text;
    
    msgDiv.appendChild(contentDiv);
    chatMessages.appendChild(msgDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const aiResponses = [
    "That's a great question! APY (Annual Percentage Yield) includes compound interest, while APR (Annual Percentage Rate) does not. So APY gives you a better idea of what you'll actually earn or pay over a year.",
    "Building credit takes time. I recommend starting with a secured credit card, keeping your utilization below 30%, and paying your balance in full every month.",
    "A good rule of thumb for budgeting is the 50/30/20 rule: 50% for needs, 30% for wants, and 20% for savings and debt repayment. Would you like me to analyze your recent transactions?",
    "I'm here to help! Financial inclusion means ensuring everyone has access to useful and affordable financial products that meet their needs.",
  ];

  const handleSend = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    // User message
    addMessage(text, 'user');
    chatInput.value = '';

    // Simulate AI thinking
    setTimeout(() => {
      // Pick a random response or match keywords if we wanted to be fancy
      let response = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      if(text.toLowerCase().includes('apy') || text.toLowerCase().includes('apr')) {
        response = aiResponses[0];
      } else if (text.toLowerCase().includes('credit')) {
        response = aiResponses[1];
      } else if (text.toLowerCase().includes('budget')) {
        response = aiResponses[2];
      }

      addMessage(response, 'ai');
    }, 1000);
  };

  if(sendBtn) sendBtn.addEventListener('click', handleSend);
  if(chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleSend();
      }
    });
  }

  // Animate the circular progress bar on load
  const progressCircle = document.querySelector('.circular-progress .progress');
  if(progressCircle) {
    // 251.2 is the circumference. 62.8 is 75% complete (251.2 * 0.25 offset).
    setTimeout(() => {
      progressCircle.style.strokeDashoffset = '62.8';
    }, 500);
  }
});
