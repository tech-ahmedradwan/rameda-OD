
// =========================
// 📁 request/app.js
// =========================
let jobs = JSON.parse(localStorage.getItem("jobs") || "[]");

document.getElementById("submitBtn").onclick = () => {
    const job = {
        id: Date.now(),
        title: title.value,
        department: department.value,
        reason: reason.value,
        salary: salary.value,
        type: type.value,
        status: "Pending",
        createdAt: new Date().toLocaleString()
    };

    if (!job.title || !job.department) return alert("Missing fields");

    jobs.push(job);
    localStorage.setItem("jobs", JSON.stringify(jobs));

    window.location.href = "../dashboard/index.html";
};
