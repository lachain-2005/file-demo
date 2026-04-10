const ids = ['sleep', 'study', 'screen', 'leisure', 'exercise', 'meals'];

// Get all values as an object
function getValues() {
  const v = {};
  ids.forEach(id => v[id] = parseFloat(document.getElementById(id).value) || 0);
  return v;
}

// Sum all values
function getTotal(v) {
  return ids.reduce((sum, id) => sum + v[id], 0);
}

// Update clock ring
function updateRing() {
  const total = Math.min(getTotal(getValues()), 24);
  const circ  = 2 * Math.PI * 80;
  const ring  = document.getElementById('ringFill');
  const hours = document.getElementById('clockHours');

  ring.style.strokeDashoffset = circ - (total / 24) * circ;
  ring.style.stroke = total > 24 ? '#ff4d6d' : total >= 22 ? '#c8ff57' : total >= 16 ? '#ffd166' : '#74b9ff';

  hours.textContent = +total.toFixed(1);
  hours.style.color = total > 24 ? '#ff4d6d' : '#c8ff57';

  const remain = +(24 - total).toFixed(1);
  document.getElementById('clockRemain').textContent = remain >= 0 ? remain + ' left' : Math.abs(remain) + ' over';
}

// Stepper buttons
function step(id, delta) {
  const inp = document.getElementById(id);
  inp.value = Math.max(0, Math.min(24, +((parseFloat(inp.value) || 0) + delta).toFixed(1)));
  updateRing();
}

// Analyze button
function analyze() {
  const vals  = getValues();
  const total = +getTotal(vals).toFixed(1);

  if (total !== 24) {
    const err = document.getElementById('errorMsg');
    const btn = document.getElementById('analyzeBtn');
    err.classList.add('visible');
    err.textContent = 'Total is ' + total + 'h — must equal exactly 24 hours.';
    btn.classList.add('error-state');
    setTimeout(() => btn.classList.remove('error-state'), 800);
    return;
  }

  document.getElementById('errorMsg').classList.remove('visible');
  buildFeedbackCards(buildFeedback(vals));
  const results = document.getElementById('results');
  results.classList.add('visible');
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Generate feedback items
function buildFeedback(v) {
  const items = [];

  if      (v.sleep < 6)  items.push({ type:'bad',  title:'Severely Sleep Deprived',    text:'Only ' + v.sleep + 'h — dangerously low.' });
  else if (v.sleep < 7)  items.push({ type:'warn', title:'Under-Sleeping',              text:v.sleep + 'h is below the recommended 7–9h.' });
  else if (v.sleep > 10) items.push({ type:'warn', title:'Over-Sleeping',               text:v.sleep + 'h is too much.' });
  else                   items.push({ type:'good', title:'Great Sleep Duration',        text:v.sleep + 'h is in the healthy range.' });

  if      (v.study < 4)  items.push({ type:'bad',  title:'Study Time Is Low',          text:'Only ' + v.study + 'h. Add more focused time.' });
  else if (v.study < 6)  items.push({ type:'warn', title:'Study Time Could Be Higher',  text:v.study + 'h — try adding 1–2 more hours.' });
  else if (v.study > 10) items.push({ type:'warn', title:'Risk of Burnout',             text:v.study + 'h is very high. Schedule breaks.' });
  else                   items.push({ type:'good', title:'Strong Study Commitment',     text:v.study + 'h shows great dedication.' });

  if      (v.screen > 5) items.push({ type:'bad',  title:'Excessive Screen Time',      text:v.screen + 'h is very high.' });
  else if (v.screen > 2) items.push({ type:'warn', title:'Screen Time Is High',        text:v.screen + 'h exceeds the recommended 2h.' });
  else                   items.push({ type:'good', title:'Screen Time Is Healthy',     text:v.screen + 'h is well-managed.' });

  if      (v.exercise === 0) items.push({ type:'bad',  title:'No Exercise Logged',    text:'Zero exercise. Even a 30-min walk helps.' });
  else if (v.exercise < 0.5) items.push({ type:'warn', title:'Exercise Is Too Short', text:v.exercise + 'h is too brief. Aim for 30–45 min.' });
  else                       items.push({ type:'good', title:'Good Exercise Habits',  text:v.exercise + 'h of exercise is great.' });

  if      (v.leisure < 0.5) items.push({ type:'warn', title:'No Time to Recharge',    text:'Almost no leisure. Even 1h of downtime matters.' });
  else if (v.leisure > 4)   items.push({ type:'warn', title:'Heavy Leisure Load',      text:v.leisure + 'h is quite high.' });
  else                      items.push({ type:'good', title:'Healthy Leisure Balance', text:v.leisure + 'h is a solid balance.' });

  return items;
}

// Render feedback cards
function buildFeedbackCards(feedback) {
  const grid = document.getElementById('feedbackGrid');
  grid.innerHTML = feedback.map((item, i) =>
    `<div class="feedback-card ${item.type}" style="animation-delay:${i * 60}ms">
      <div class="fb-title">${item.title}</div>
      <div class="fb-text">${item.text}</div>
    </div>`
  ).join('');
}

// Reset everything
function resetAll() {
  ids.forEach(id => document.getElementById(id).value = 0);
  document.getElementById('results').classList.remove('visible');
  document.getElementById('errorMsg').classList.remove('visible');
  updateRing();
  window.scrollTo({ behavior: 'smooth', top: 0 });
}

// Listen for input changes
ids.forEach(id => document.getElementById(id).addEventListener('input', updateRing));

updateRing();