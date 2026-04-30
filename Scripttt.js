// ── SPA PAGE ROUTER ─────────────────────────────────────────────────
function showPage(id) {
  // hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active','fade-in');
  });
  // show target
  const target = document.getElementById('page-' + id);
  if (!target) return;
  target.classList.add('active');
  // trigger animation on next frame
  requestAnimationFrame(() => target.classList.add('fade-in'));
  // update nav active state
  document.querySelectorAll('#nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });
  // scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // re-run scroll reveal for this page
  observeReveals();
  // re-init quiz if navigating to quiz page
  if (id === 'quiz') renderQuiz();
}

function observeReveals() {
  const reveals = document.querySelectorAll('.page.active .reveal:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => obs.observe(el));
}

// HAMBURGER
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  if (ham && links) {
    ham.addEventListener('click', () => links.classList.toggle('open'));
    // close menu on link click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }
  // smooth anchor scroll inside material page
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  // show home by default
  showPage('home');
});



  
  // Store all editable elements on load
  const _editables = [];
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[contenteditable]').forEach(el => {
      _editables.push(el);
    });
  });

  function toggleEdit() {
    editMode = !editMode;
    const btn = document.getElementById('toggle-edit');
    const bar = document.getElementById('edit-bar');

    if (editMode) {
      document.body.classList.add('edit-mode');
      _editables.forEach(el => el.setAttribute('contenteditable', 'true'));
      btn.textContent = '✕';
      btn.classList.add('on');
      btn.title = 'Exit Edit Mode';
      bar.classList.add('visible');
    } else {
      document.body.classList.remove('edit-mode');
      _editables.forEach(el => el.setAttribute('contenteditable', 'false'));
      btn.textContent = '✏️';
      btn.classList.remove('on');
      btn.title = 'Edit Content';
      bar.classList.remove('visible');
    }
  }

  // SCROLL REVEAL
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ===== QUIZ LOGIC ===== */
  const quizData = [
    // ── TOPIC A: Environmental Health ───────────────────────────────
    {
      q: "🌍 PHENOMENON CHECK: Only 11% of Indonesians have clean water available at all times, yet Indonesia is an archipelago surrounded by water. What is the MOST likely reason for this gap?",
      opts: [
        "Indonesia has too little rainfall to collect water",
        "Poor water distribution systems and contamination of water sources",
        "Indonesians prefer buying bottled water over tap water",
        "All Indonesian rivers are too polluted to treat"
      ],
      ans: 1,
      exp: "The gap is primarily due to poor water distribution infrastructure and widespread contamination — not a lack of water itself. 40% of groundwater is contaminated with E. coli, and many areas lack piped water systems."
    },
    {
      q: "A water source is considered safe if it is at least how many meters away from any waste or sewage site?",
      opts: ["5 meters","10 meters","15 meters","20 meters"],
      ans: 1,
      exp: "A water source is considered safe if it is at least 10 meters away from any waste or sewage to prevent contamination."
    },
    {
      q: "In the context of fashion, what does 'upcycling' mean?",
      opts: [
        "Buying new expensive branded clothes",
        "Donating old clothes to charity",
        "Transforming old clothes into new, valuable items",
        "Washing clothes with eco-friendly detergent"
      ],
      ans: 2,
      exp: "Upcycling means creatively transforming old or discarded clothing into new, valuable items — reducing textile waste and extending the life of materials."
    },
    // ── TOPIC B: Climate Change ──────────────────────────────────────
    {
      q: "🔬 INQUIRY THINKING: A student claims that 'using the internet has no environmental impact.' Based on what you've learned, how would you respond?",
      opts: [
        "They are correct — digital activity produces no physical emissions",
        "They are wrong — the IT sector generates 3–4% of global carbon emissions through server energy use",
        "They are partially right — only video streaming produces emissions",
        "They are wrong — but only social media apps are the problem"
      ],
      ans: 1,
      exp: "The IT sector generates 3–4% of global carbon emissions (IEA, 2023). Every stream, scroll, and online game uses server energy — this is known as a digital carbon footprint. The student's claim is incorrect."
    },
    {
      q: "What percentage of global greenhouse gas emissions is attributed to livestock farming?",
      opts: ["7%","10%","14.5%","20%"],
      ans: 2,
      exp: "Livestock farming — especially cattle — accounts for 14.5% of global greenhouse gas emissions, making dietary choices an important factor in climate action."
    },
    {
      q: "By how much can cycling instead of driving reduce personal carbon emissions?",
      opts: ["Up to 30%","Up to 50%","Up to 67%","Up to 80%"],
      ans: 2,
      exp: "Cycling instead of driving can reduce personal carbon emissions by up to 67% — making it one of the most impactful individual lifestyle changes for the climate."
    },
    // ── TOPIC C: Energy Crisis ───────────────────────────────────────
    {
      q: "🔬 INQUIRY THINKING: Indonesia has vast geothermal reserves, yet still relies heavily on fossil fuels. If you were analyzing this as a research problem, what would be the most logical hypothesis for why this is the case?",
      opts: [
        "Indonesia has not yet discovered its geothermal potential",
        "Geothermal energy produces more emissions than coal",
        "High upfront infrastructure costs and existing fossil fuel dependency create barriers to transition",
        "The Indonesian government prefers nuclear energy over geothermal"
      ],
      ans: 2,
      exp: "The most logical hypothesis is that high infrastructure investment costs and existing fossil fuel dependency create economic and political barriers to rapid transition — a classic challenge in energy policy, not a lack of resources."
    },
    {
      q: "Which alternative energy source uses steam from the Earth's core to drive turbines?",
      opts: ["Biogas","Bioethanol","Geothermal","Waste-to-Energy"],
      ans: 2,
      exp: "Geothermal energy (PLTPB) harnesses steam from the Earth's core to drive turbines. Indonesia sits on one of the world's largest geothermal reserves."
    },
    // ── TOPIC D: Food Availability ───────────────────────────────────
    {
      q: "🌍 PHENOMENON CHECK: Indonesia wastes 23–48 million tons of food per year, yet has a 'moderate' hunger score. What does this paradox BEST illustrate?",
      opts: [
        "Indonesia produces too little food to feed its population",
        "Food security is not just about production — it is also about fair distribution and reducing waste",
        "The Global Hunger Index is an inaccurate measure for Indonesia",
        "Indonesian people are not educated about nutrition"
      ],
      ans: 1,
      exp: "This paradox illustrates that food security depends not just on how much food is produced, but on how fairly it is distributed and how little is wasted. Singapore, with little farmland, shows that distribution matters enormously."
    },
    {
      q: "How much food is wasted globally every year according to the FAO?",
      opts: ["500 million tons","1.3 billion tons","2.5 billion tons","3.8 billion tons"],
      ans: 1,
      exp: "According to the FAO, 1.3 billion tons of food is wasted globally every year — worsening both food insecurity and climate change through methane emissions from decomposing food."
    },
    // ── SDG 13: Climate Action ───────────────────────────────────────
    {
      q: "🌱 SDG CONNECTION: SDG 13 calls for urgent action on climate change. Which of the following student actions DIRECTLY contributes to SDG 13 Target 13.3 (improving climate education and awareness)?",
      opts: [
        "Buying a new electric car",
        "Sharing knowledge about climate change with peers and family",
        "Investing in renewable energy companies",
        "Moving to a country with better environmental policies"
      ],
      ans: 1,
      exp: "SDG 13 Target 13.3 focuses on improving education and awareness about climate change. Sharing knowledge with peers and family is a direct, accessible action that every student can take — and it multiplies impact across communities."
    },
    {
      q: "🌱 SDG CONNECTION: The water filtration experiment you conducted connects most directly to which SDG?",
      opts: [
        "SDG 4 — Quality Education",
        "SDG 6 — Clean Water and Sanitation",
        "SDG 11 — Sustainable Cities",
        "SDG 17 — Partnerships for the Goals"
      ],
      ans: 1,
      exp: "SDG 6 — Clean Water and Sanitation — directly aligns with the water filtration experiment. Access to clean water is a global challenge, and understanding filtration technology is a practical step toward achieving SDG 6, especially in underserved communities in Indonesia."
    }
  ];

  let currentQ = 0, score = 0, answered = false;
  let userAnswers = new Array(quizData.length).fill(null);

  function renderQuiz() {
    const q = quizData[currentQ];
    document.getElementById('quiz-progress-text').textContent = `Question ${currentQ + 1} of ${quizData.length}`;
    document.getElementById('quiz-progress-bar').style.width = ((currentQ + 1) / quizData.length * 100) + '%';
    document.getElementById('quiz-question').textContent = q.q;

    const optsEl = document.getElementById('quiz-options');
    optsEl.innerHTML = '';
    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65+i)}</span><span>${opt}</span>`;
      if (userAnswers[currentQ] !== null) {
        if (i === q.ans) btn.classList.add('correct');
        else if (i === userAnswers[currentQ]) btn.classList.add('wrong');
        btn.disabled = true;
      }
      btn.addEventListener('click', () => selectAnswer(i));
      optsEl.appendChild(btn);
    });

    const expEl = document.getElementById('quiz-explanation');
    if (userAnswers[currentQ] !== null) {
      expEl.style.display = 'block';
      expEl.innerHTML = `<span class="exp-icon">${userAnswers[currentQ] === q.ans ? '✅' : '❌'}</span><span>${q.exp}</span>`;
    } else {
      expEl.style.display = 'none';
    }

    document.getElementById('quiz-prev').disabled = currentQ === 0;
    document.getElementById('quiz-next').style.display = currentQ < quizData.length - 1 ? 'inline-flex' : 'none';
    document.getElementById('quiz-submit').style.display = currentQ === quizData.length - 1 && userAnswers[currentQ] !== null ? 'inline-flex' : 'none';
  }

  function selectAnswer(i) {
    if (userAnswers[currentQ] !== null) return;
    userAnswers[currentQ] = i;
    if (i === quizData[currentQ].ans) score++;
    renderQuiz();
    if (currentQ === quizData.length - 1) {
      document.getElementById('quiz-submit').style.display = 'inline-flex';
    }
  }

  function showResults() {
    const pct = Math.round(score / quizData.length * 100);
    let grade, msg, color;
    if (pct >= 90) { grade = 'Excellent! 🏆'; msg = 'Outstanding! You have a deep understanding of environmental issues.'; color = '#52b788'; }
    else if (pct >= 70) { grade = 'Good Job! 🌟'; msg = 'Well done! Review a few areas and you\'ll master this topic.'; color = '#48cae4'; }
    else if (pct >= 50) { grade = 'Keep Going! 📚'; msg = 'You\'re getting there! Re-read the material and try again.'; color = '#c9a84c'; }
    else { grade = 'Try Again! 💪'; msg = 'Don\'t give up! Go back through the content carefully and retry.'; color = '#e76f51'; }

    document.getElementById('quiz-main').style.display = 'none';
    const res = document.getElementById('quiz-results');
    res.style.display = 'block';
    res.innerHTML = `
      <div class="result-circle" style="border-color:${color}">
        <div class="result-num" style="color:${color}">${pct}<span>%</span></div>
        <div class="result-raw">${score} / ${quizData.length}</div>
      </div>
      <h3 class="result-grade" style="color:${color}">${grade}</h3>
      <p class="result-msg">${msg}</p>
      <div class="result-breakdown">
        ${quizData.map((q,i) => `
          <div class="rb-item ${userAnswers[i] === q.ans ? 'rb-correct' : 'rb-wrong'}">
            <span class="rb-icon">${userAnswers[i] === q.ans ? '✓' : '✗'}</span>
            <span class="rb-q">Q${i+1}: ${q.q.substring(0,55)}...</span>
          </div>
        `).join('')}
      </div>
      <button class="quiz-nav-btn" onclick="restartQuiz()">🔄 Try Again</button>
    `;
  }

  function restartQuiz() {
    currentQ = 0; score = 0;
    userAnswers = new Array(quizData.length).fill(null);
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-main').style.display = 'block';
    renderQuiz();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderQuiz();
    document.getElementById('quiz-prev').addEventListener('click', () => { if(currentQ > 0){ currentQ--; renderQuiz(); } });
    document.getElementById('quiz-next').addEventListener('click', () => { if(currentQ < quizData.length-1){ currentQ++; renderQuiz(); } });
    document.getElementById('quiz-submit').addEventListener('click', showResults);
  });

function switchTab(id) {
  document.querySelectorAll('.curr-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.curr-tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelector(`[onclick="switchTab('${id}')"]`).classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
  observeReveals();
}


// TAB SWITCHER
function switchTab(id) {
  document.querySelectorAll('.curr-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.curr-tab-pane').forEach(p => p.classList.remove('active'));
  const btn = document.querySelector('.curr-tab[onclick="switchTab(\''+id+'\')"]');
  if(btn) btn.classList.add('active');
  const pane = document.getElementById('tab-' + id);
  if(pane) { pane.classList.add('active'); observeReveals(); }
}


// ══════════════════════════════════════════
//  EXPORT WORKSHEET TO PDF
// ══════════════════════════════════════════
function exportWorksheetPDF() {
  const btn = document.getElementById('pdf-btn');
  const name  = document.getElementById('pdf-name').value.trim()  || 'Student Name';
  const klass = document.getElementById('pdf-class').value.trim() || 'Class';
  const group = document.getElementById('pdf-group').value.trim() || 'Group';

  // Validate
  if (!document.getElementById('pdf-name').value.trim()) {
    document.getElementById('pdf-name').style.border = '2px solid #e76f51';
    document.getElementById('pdf-name').focus();
    return;
  }

  btn.textContent = '⏳ Generating PDF...';
  btn.disabled = true;

  // Helper: get textarea value safely
  const get = id => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  };

  // Helper: get checkboxes
  const getChecks = () => {
    const ids = ['cb-color','cb-odor','cb-turbidity','cb-speed','cb-sediment','cb-other'];
    const labels = ['Water color','Odor','Turbidity','Filtration speed','Sediment level','Other'];
    return ids.map((id,i) => {
      const el = document.getElementById(id);
      return el && el.checked ? labels[i] : null;
    }).filter(Boolean).join(', ') || '—';
  };

  // ── Build PDF HTML ─────────────────────────────────────────────────
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', {day:'2-digit', month:'long', year:'numeric'});

  const row = (q, a) => `
    <div style="margin-bottom:20px; page-break-inside:avoid;">
      <div style="font-size:11px; font-weight:700; color:#1a3a2a; margin-bottom:6px; font-family:Arial,sans-serif; text-transform:uppercase; letter-spacing:0.5px;">${q}</div>
      <div style="background:#f8fffe; border:1px solid #c8e6c9; border-left:4px solid #2d6a4f; border-radius:6px; padding:10px 14px; font-size:12px; color:#222; line-height:1.65; font-family:Arial,sans-serif; min-height:36px; white-space:pre-wrap;">${a || '<span style="color:#aaa; font-style:italic;">No answer provided</span>'}</div>
    </div>`;

  const stageHeader = (num, title, color, bg) => `
    <div style="background:${bg}; border-radius:10px; padding:14px 20px; margin:28px 0 18px; display:flex; align-items:center; gap:14px; page-break-inside:avoid;">
      <div style="width:36px; height:36px; background:${color}; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:700; color:white; font-family:Arial,sans-serif; flex-shrink:0;">${num}</div>
      <div>
        <div style="font-size:9px; color:${color}; font-family:Arial,sans-serif; letter-spacing:2px; text-transform:uppercase; margin-bottom:2px;">PBL STAGE ${num}</div>
        <div style="font-size:15px; font-weight:700; color:#1a3a2a; font-family:Georgia,serif;">${title}</div>
      </div>
    </div>`;

  const pdfHTML = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Water Filtration Worksheet — ${name}</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: Arial, sans-serif; background: white; color: #222; }
  @media print {
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .no-break { page-break-inside: avoid; }
  }
</style>
</head>
<body style="padding:32px 40px; max-width:800px; margin:0 auto;">

  <!-- HEADER -->
  <div style="background:#1a3a2a; border-radius:12px; padding:28px 32px; margin-bottom:28px; position:relative; overflow:hidden;">
    <div style="position:absolute; top:-10px; right:-10px; font-size:80px; opacity:0.06;">💧</div>
    <div style="font-size:10px; letter-spacing:3px; color:#b7e4c7; font-family:Arial,sans-serif; text-transform:uppercase; margin-bottom:8px;">Student Worksheet · ESD-Oriented PBL</div>
    <div style="font-size:22px; font-weight:700; color:white; font-family:Georgia,serif; margin-bottom:4px;">Simple Water Filtration Experiment</div>
    <div style="font-size:13px; color:rgba(255,255,255,0.6); font-family:Arial,sans-serif;">Environmental Issues · Science Grade IX · Kurikulum Merdeka</div>
  </div>

  <!-- STUDENT INFO -->
  <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; margin-bottom:28px;">
    <div style="background:#f0faf4; border:1px solid #c8e6c9; border-radius:8px; padding:12px 16px;">
      <div style="font-size:9px; color:#2d6a4f; letter-spacing:2px; text-transform:uppercase; margin-bottom:4px; font-family:Arial;">Student Name</div>
      <div style="font-size:14px; font-weight:700; color:#1a3a2a; font-family:Arial;">${name}</div>
    </div>
    <div style="background:#f0faf4; border:1px solid #c8e6c9; border-radius:8px; padding:12px 16px;">
      <div style="font-size:9px; color:#2d6a4f; letter-spacing:2px; text-transform:uppercase; margin-bottom:4px; font-family:Arial;">Class</div>
      <div style="font-size:14px; font-weight:700; color:#1a3a2a; font-family:Arial;">${klass}</div>
    </div>
    <div style="background:#f0faf4; border:1px solid #c8e6c9; border-radius:8px; padding:12px 16px;">
      <div style="font-size:9px; color:#2d6a4f; letter-spacing:2px; text-transform:uppercase; margin-bottom:4px; font-family:Arial;">Date</div>
      <div style="font-size:14px; font-weight:700; color:#1a3a2a; font-family:Arial;">${dateStr}</div>
    </div>
    <div style="background:#f0faf4; border:1px solid #c8e6c9; border-radius:8px; padding:12px 16px; grid-column:span 3;">
      <div style="font-size:9px; color:#2d6a4f; letter-spacing:2px; text-transform:uppercase; margin-bottom:4px; font-family:Arial;">Group</div>
      <div style="font-size:14px; font-weight:700; color:#1a3a2a; font-family:Arial;">${group}</div>
    </div>
  </div>

  <!-- STAGE 1 -->
  ${stageHeader(1, 'Problem Orientation', '#2d6a4f', '#e8f5ee')}
  ${row('Q1. What is the core problem that needs to be solved?', get('ans-1'))}
  ${row('Q2. What do you already know about water filtration? What do you need to find out?', get('ans-2'))}

  <!-- STAGE 2 -->
  ${stageHeader(2, 'Organizing the Learning', '#2d6a4f', '#e8f5ee')}
  ${row('Q3. List the materials you will use (order from top to bottom of your filter):', get('ans-3'))}
  ${row('Q4. What is your hypothesis?', get('ans-4'))}
  ${row('Q5. How will you measure if your filter is effective? (Checked observations):', getChecks())}

  <!-- STAGE 3 -->
  ${stageHeader(3, 'Guided Investigation — Observation Data', '#1a6b8a', '#e0f4fb')}
  <div style="margin-bottom:20px; page-break-inside:avoid;">
    <div style="font-size:11px; font-weight:700; color:#1a3a2a; margin-bottom:10px; font-family:Arial; text-transform:uppercase; letter-spacing:0.5px;">Observation Table</div>
    <table style="width:100%; border-collapse:collapse; font-size:12px; font-family:Arial;">
      <thead>
        <tr>
          <th style="background:#1a6b8a; color:white; padding:10px 12px; text-align:left; border-radius:6px 0 0 0;">Parameter</th>
          <th style="background:#1a6b8a; color:white; padding:10px 12px; text-align:left;">Before Filtration</th>
          <th style="background:#1a6b8a; color:white; padding:10px 12px; text-align:left; border-radius:0 6px 0 0;">After Filtration</th>
        </tr>
      </thead>
      <tbody>
        <tr style="background:#f8fffe;">
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb; font-weight:600; color:#1a3a2a;">Color</td>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb;">${get('ans-color-before') || '—'}</td>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb;">${get('ans-color-after') || '—'}</td>
        </tr>
        <tr>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb; font-weight:600; color:#1a3a2a;">Smell</td>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb;">${get('ans-smell-before') || '—'}</td>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb;">${get('ans-sed-after') || '—'}</td>
        </tr>
        <tr style="background:#f8fffe;">
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb; font-weight:600; color:#1a3a2a;">Turbidity (1–5)</td>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb;">${get('ans-turb-before') || '—'}</td>
          <td style="padding:9px 12px; border-bottom:1px solid #e0f4fb;">${get('ans-turb-after') || '—'}</td>
        </tr>
        <tr>
          <td style="padding:9px 12px; font-weight:600; color:#1a3a2a;">Turbidity Description</td>
          <td style="padding:9px 12px;">${get('ans-turb-desc-before') || '—'}</td>
          <td style="padding:9px 12px;">${get('ans-speed-after') || '—'}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- STAGE 4 -->
  ${stageHeader(4, 'Developing & Presenting Results', '#4a3580', '#edebf8')}
  ${row('Q6. Did your water become clearer after filtration? Describe the change you observed:', get('ans-6'))}
  ${row('Q7. Which material worked best in your filter? Explain why:', get('ans-7'))}
  ${row('Q8. Was your hypothesis correct? Explain:', get('ans-8'))}
  ${row('Q9. Could your filter design help the village in the problem scenario? What are its limitations?', get('ans-9'))}

  <!-- STAGE 5 -->
  ${stageHeader(5, 'Reflection & Evaluation', '#8a5c20', '#fdf3d0')}
  ${row('Q10. What was the most important thing you learned from this experiment?', get('ans-10'))}
  ${row('Q11. What would you improve about your filter design if you did it again?', get('ans-11'))}
  ${row('Q12. What is ONE action you commit to taking to support clean water access in your community?', get('ans-12'))}

  <!-- FOOTER -->
  <div style="margin-top:36px; padding-top:16px; border-top:2px solid #c8e6c9; display:flex; justify-content:space-between; align-items:center;">
    <div>
      <div style="font-size:10px; color:#2d6a4f; font-family:Arial; font-weight:600; letter-spacing:1px; text-transform:uppercase;">Environmental Issues · Grade IX</div>
      <div style="font-size:10px; color:#aaa; font-family:Arial; margin-top:2px;">Science · Kurikulum Merdeka · ESD-Oriented PBL · SDG 6 &amp; 13</div>
    </div>
    <div style="font-size:10px; color:#aaa; font-family:Arial; text-align:right;">
      Teacher: Ms. Novia Najwa Wahyudin<br>
      Universitas Pendidikan Indonesia
    </div>
  </div>

</body>
</html>`;

  // Open in new window and print
  const win = window.open('', '_blank');
  win.document.write(pdfHTML);
  win.document.close();

  win.onload = () => {
    setTimeout(() => {
      win.print();
      btn.textContent = '✓ PDF Ready!';
      btn.style.background = 'linear-gradient(135deg, #1a6b8a, #48cae4)';
      setTimeout(() => {
        btn.textContent = '⬇ DOWNLOAD PDF';
        btn.style.background = 'linear-gradient(135deg, var(--green-mid), var(--green-bright))';
        btn.disabled = false;
      }, 3000);
    }, 500);
  };
}
// PHOTO PREVIEW
function previewPhoto(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.getElementById('profile-photo');
      if (img) { img.src = e.target.result; img.style.display = 'block'; }
    };
    reader.readAsDataURL(input.files[0]);
  }
}
