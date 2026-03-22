document.getElementById("analyzeBtn").addEventListener("click", analyzeResume);

async function analyzeResume() {
  const fileInput = document.getElementById("resumeFile");
  const jobDesc = document.getElementById("jobDesc").value;
  const resultBox = document.getElementById("resultBox");
  const analyzeBtn = document.getElementById("analyzeBtn");

  if (fileInput.files.length === 0) {
    alert("Please upload a resume PDF.");
    return;
  }

  if (jobDesc.trim() === "") {
    alert("Please enter a job description.");
    return;
  }

  const formData = new FormData();
  formData.append("resume", fileInput.files[0]);
  formData.append("job_description", jobDesc);

  // Loading state
  analyzeBtn.innerText = "Processing...";
  analyzeBtn.disabled = true;

  resultBox.style.display = "block";
  resultBox.innerHTML = `
    <div style="text-align: center; color: var(--text-secondary); padding: 40px;">
      <p>Consulting AI Ranking Engine...</p>
    </div>
  `;
  resultBox.scrollIntoView({ behavior: "smooth", block: "start" });

  try {
    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    let skillTags = "";
    for (let skill in data.skill_percentages) {
      let percent = data.skill_percentages[skill];
      const typeClass = percent > 70 ? 'tag-match' : '';
      skillTags += `
        <span class="tag ${typeClass}">${skill.toUpperCase()} (${percent}%)</span>
      `;
    }

    // Capture "Candidate Name" or fallback
    const candidateName = fileInput.files[0].name.replace('.pdf', '') || "Candidate Analysis";

    resultBox.innerHTML = `
      <div class="ranked-item">
        <div class="rank-info">
          <span class="project-tag">Match Report</span>
          <h2>${candidateName}</h2>
          <div class="skill-tags">
            ${skillTags}
          </div>
          <div style="margin-top: 24px;">
            <a href="../${data.pdf_saved_at}" target="_blank" style="color: var(--accent-teal); text-decoration: none; font-size: 14px; font-weight: 600;">
              ⬇ Download Optimized Report
            </a>
          </div>
        </div>
        <div class="score-pill">
          ${data.fit_score}%
        </div>
      </div>
    `;

    resultBox.scrollIntoView({ behavior: "smooth", block: "start" });

  } catch (error) {
    resultBox.innerHTML = `
      <div style="text-align: center; color: #ff453a; padding: 40px; background: var(--card-bg); border-radius: 20px;">
        <p>Ranking Engine Offline. Please check your backend connection.</p>
      </div>
    `;
  } finally {
    analyzeBtn.innerText = "Start AI Analysis";
    analyzeBtn.disabled = false;
  }
}
