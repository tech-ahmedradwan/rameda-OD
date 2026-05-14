
// =========================
// 📁 dashboard/app.js
// =========================
let jobs = JSON.parse(localStorage.getItem("jobs") || "[]");
let currentTab = "all";

window.onload = () => {
    renderStats();
    renderJobs();
};

function navigateRequest() {
    window.location.href = "../request/index.html";
}

function renderStats() {
    total.innerText = `Total: ${jobs.length}`;
    pending.innerText = `Pending: ${jobs.filter(j => j.status === 'Pending').length}`;
    approved.innerText = `Approved: ${jobs.filter(j => j.status === 'Approved').length}`;
}

function showTab(tab) {
    currentTab = tab;
    renderJobs();
}

function renderJobs() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let filtered = jobs;
    if (currentTab !== 'all') filtered = jobs.filter(j => j.status === capitalize(currentTab));

    filtered.forEach(job => {
        const div = document.createElement("div");
        div.className = "job";

        div.innerHTML = `
      <h3>${job.title}</h3>
      <p>${job.department}</p>
      <p>${job.createdAt}</p>
      <p>Status: ${job.status}</p>
      ${job.status === 'Pending' ? `<button onclick="approve(${job.id})">Approve</button>` : ''}
    `;

        list.appendChild(div);
    });
}

function approve(id) {
    const job = jobs.find(j => j.id === id);
    job.status = "Approved";
    localStorage.setItem("jobs", JSON.stringify(jobs));
    renderStats();
    renderJobs();
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

