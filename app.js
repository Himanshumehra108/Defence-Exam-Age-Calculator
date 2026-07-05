let selectedExam = null;
document.querySelectorAll('.exam-btn').forEach(btn => {
    btn.addEventListener('click',() =>selectExam(btn));
});

document.getElementById('calculateBtn').addEventListener('click',calculate);

function selectExam(btn){
    document.querySelectorAll('.exam-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    selectedExam = btn.getAttribute('data-exam');

    const ex = EXAMS[selectedExam];
    const genderGroup = document.getElementById('genderGroup');
    const needsGender = 
    ex.gender.toLowerCase().includes('men only')||
    ex.gender.toLowerCase().includes('women only')||
    ex.gender.toLowerCase().includes('men and women');

  genderGroup.classList.toggle('hidden', !needsGender);
}
function calculateAge(fromDate , toDate){
    let years = toDate.getFullYear() - fromDate.getFullYear();
    let months = toDate.getMonth() - fromDate.getMonth();
    let days = toDate.getDate() - fromDate.getDate(); 
    if(days <0){
        months--;
    } 
    if(months<0){
        years--;
        months+=12;
    }
    return years+ months/12;
}
function calculate() {
    const dobInput = document.getElementById('dob').value;
    const examYear = parseInt(document.getElementById('examYear').value);
    const genderField = document.getElementById('gender');
    const gender = genderField ? genderField.value:null;
    if (!dobInput) {
    alert('Please enter your date of birth.');
    return;
  }
  if (!selectedExam) {
    alert('Please select an exam.');
    return;
  }
   if (!examYear || examYear < 2026) {
    alert('Please enter a valid exam year (2026 or later).');
    return;
  }
  const dob = new Date(dobInput);
  const exam = EXAMS[selectedExam];
  const referenceDate = new Date(examYear, 5, 1);
  const age = calculateAge(dob, referenceDate);
  const ageYears = Math.floor(age);
  const ageMonths = Math.round((age - ageYears) * 12);
  const tooOld = age > exam.ageMax;
  const genderRestriction = exam.gender.toLowerCase();
let overallGenderOk = true;

if (genderRestriction.includes('men only') && gender !== 'male') {
  overallGenderOk = false;
}
if (genderRestriction.includes('women only') && gender !== 'female') {
  overallGenderOk = false;
}

const isEligible = age >= exam.ageMin && age <= exam.ageMax && overallGenderOk;
  const branchResults = [];
  for (const [branchName, branch] of Object.entries(exam.branches)) {
    const ageOk = age >= branch.min && age <= branch.max;
    const genderOk = !branch.g || branch.g === gender;
    branchResults.push({
      name: branchName,
      eligible: ageOk && genderOk,
      ageOk: ageOk,
      genderOk: genderOk
    });
}
  const maxAgeDate = new Date(dob);
  maxAgeDate.setMonth(dob.getMonth() + Math.round(exam.ageMax * 12));
  const timeRemaining = calculateAge(referenceDate, maxAgeDate);
  const remainingYears = Math.floor(Math.max(0,timeRemaining));
  const remainingMonths = Math.round((Math.max(0,timeRemaining) - remainingYears)* 12);

  let timeUntilEligible = null;
  if(age< exam.ageMin) {
    const wait = exam.ageMin - age;
    timeUntilEligible ={
      years: Math.floor(wait),
      months:Math.round((wait- Math.floor(wait)) *12)
    };
  }
  let attemptsPerYear = (exam.freq ==="Annual") ? 1:2;
  let attemptsLeft =0;
  if(timeRemaining >0){
    attemptsLeft = Math.max(1,Math.floor(timeRemaining* attemptsPerYear));
  }
  renderResults({
    isEligible,
    ageYears,
    ageMonths,
    examYear,
    exam,branchResults,
    timeRemaining,
    remainingYears,
    remainingMonths,
    timeUntilEligible,
    tooOld,
    overallGenderOk,
    attemptsLeft
  });
}

function renderResults(data){
  const output = document.getElementById('output');
  let statusMsg , statusClass;
  if(data.isEligible){
    statusMsg =`✅ Eligible for ${selectedExam}`;
    statusClass =`eligible`;
  }
  else if(data.tooOld){
    statusMsg =`❌ Over age limit for ${selectedExam}`;
    statusClass = 'not-eligible';
  }
  else if(!data.overallGenderOk) {
  statusMsg = `❌ Not eligible for ${selectedExam} (${data.exam.gender})`;
  statusClass = 'not-eligible';
  }
  else{
    statusMsg =`❌ Not yet eligible for ${selectedExam}`;
    statusClass =`not-eligible`;
  }
  let waitMsg ='';
  if(data.timeUntilEligible){
    const{ years ,months } =data.timeUntilEligible;
   waitMsg = `<p class="wait-msg">⏳ You will become eligible in ${years > 0 ? years + 'y ' : ''}${months}m</p>`;
  }
  const remainingStr = data.timeRemaining >0  ? `${data.remainingYears}y ${data.remainingMonths}m`
    : 'Expired';
  
  const metricsHTML = `
    <div class="metrics-grid">
      <div class="metric-box">
        <p class="metric-label">Your Age</p>
        <p class="metric-value">${data.ageYears}y ${data.ageMonths}m</p>
      </div>
       <div class="metric-box">
        <p class="metric-label">Age Window</p>
        <p class="metric-value">${data.exam.ageMin}–${data.exam.ageMax} yrs</p>
      </div>
      <div class="metric-box">
        <p class="metric-label">Time Left</p>
        <p class="metric-value">${remainingStr}</p>
      </div>
      <div class="metric-box">
        <p class="metric-label">Attempts Left</p>
        <p class="metric-value">${data.isEligible ? data.attemptsLeft : '—'}</p>
      </div>
    </div>
  `;
  let branchHTML ='';
  if(data.branchResults.length>1){
    const items = data.branchResults.map(b => {
      const icon = b.eligible?'✅' : '❌';
      const cls = b.eligible?  'eligible-yes' : 'eligible-no';
      let note = '';
      if (!b.genderOk) note = ' (gender restriction)';
      else if (!b.ageOk) note = ' (age mismatch)';
      return `<li class="branch-item ${cls}">${icon} ${b.name}${note}</li>`;
    }).join('');
    branchHTML = `
      <div class="branch-list">
        <p class="branch-title">Branch Eligibility</p>
        <ul>${items}</ul>
      </div>
    `;
    }
  const tagsHTML = data.exam.tags.map(t => `<span class="tag">${t}</span>`).join('');
  // ---- REQUIREMENTS CARD ----
  const reqHTML = `
    <div class="requirements-card">
      <h3 class="req-title">${data.exam.full} — Requirements</h3>
      <div class="tags">${tagsHTML}</div>
      <table class="req-table">
        <tr><td class="req-label">📚 Education</td><td class="req-value">${data.exam.edu}</td></tr>
        <tr><td class="req-label">👥 Gender</td><td class="req-value">${data.exam.gender}</td></tr>
        <tr><td class="req-label">💍 Marital Status</td><td class="req-value">${data.exam.marital}</td></tr>
        <tr><td class="req-label">🏃 Physical</td><td class="req-value">${data.exam.physical}</td></tr>
        <tr><td class="req-label">🔔 Notification</td><td class="req-value">Usually ${data.exam.notification}</td></tr>
      </table>
      <p class="note">* Age calculated as on 1 June of exam year. "Attempts left" is an estimate based on exam frequency (${data.exam.freq}) — there is no official cap; you're eligible as long as you're within the age window.</p>
    </div>
  `;

   output.innerHTML = `
    <div class="result-card ${statusClass}">
      <p class="result-status">${statusMsg}</p>
      ${waitMsg}
      ${metricsHTML}
      ${branchHTML}
    </div>
    ${reqHTML}
  `;
}
