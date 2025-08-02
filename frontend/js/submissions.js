window.addEventListener("DOMContentLoaded", () => {
  const submissions = JSON.parse(localStorage.getItem("submissions")) || [];
  const tableBody = document.getElementById("submissionsTableBody");

  function saveAndRender() {
    localStorage.setItem("submissions", JSON.stringify(submissions));
    renderTable();
  }

  function renderTable() {
    tableBody.innerHTML = "";

    if (submissions.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7">No submissions found.</td></tr>`;
      return;
    }

    submissions.forEach((sub, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${sub.drawing}</td>
        <td>${sub.firm}</td>
        <td>${sub.station}</td>
        <td>${sub.submissionDate}</td>
        <td>${sub.targetDate}</td>
        <td>${sub.status || "Pending"}</td>
        <td>
          <div style="display: flex; gap: 4px;">
            ${sub.status === "Approved" ? "" : `
              <button class="action-btn" data-index="${index}" data-action="approve">✅</button>
              <button class="action-btn" data-index="${index}" data-action="reject">❌</button>
              <button class="action-btn" data-index="${index}" data-action="comment">💬</button>
              <button class="action-btn" data-index="${index}" data-action="review">👁️</button>
            `}
            ${(sub.status === "Rejected" || sub.status === "Commented") ? `
              <button class="action-btn" data-index="${index}" data-action="resubmit">🔄</button>
            ` : ""}
          </div>
          <div class="form-container" id="form-${index}" style="display: none;"></div>
        </td>
      `;
      tableBody.appendChild(row);
    });

    document.querySelectorAll(".action-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);
        const action = btn.dataset.action;
        showForm(index, action);
      });
    });
  }

  function showForm(index, action) {
    document.querySelectorAll(".form-container").forEach(f => f.style.display = "none");

    const container = document.getElementById(`form-${index}`);
    container.innerHTML = "";
    container.style.display = "block";

    const form = document.createElement("form");
    form.className = "action-form";

    const fields = {
      approve: `
        <label>Approval Date: <input type="date" name="approvalDate" required></label>
        <button type="submit">Confirm ✅</button>
      `,
      review: `
        <label>Review Start Date: <input type="date" name="reviewDate" required></label>
        <button type="submit">Start Review 👁️</button>
      `,
      reject: `
        <label>Rejection Date: <input type="date" name="rejectionDate" required></label>
        <button type="submit">Reject ❌</button>
      `,
      comment: `
        <label>Comment: <input type="text" name="comment" required></label>
        <label>Comment Date: <input type="date" name="commentDate" required></label>
        <button type="submit">Submit 💬</button>
      `,
      resubmit: `
        <label>New Submission Date: <input type="date" name="resubmissionDate" required></label>
        <label>New Target Date: <input type="date" name="newTargetDate" required></label>
        <button type="submit">Resubmit 🔄</button>
      `
    };

    form.innerHTML = fields[action] || "<p>Unknown action</p>";

    form.onsubmit = e => {
      e.preventDefault();
      const sub = submissions[index];

      switch (action) {
        case "approve":
          sub.status = "Approved";
          sub.approvalDate = form.approvalDate.value;
          break;
        case "review":
          sub.status = "Under Review";
          sub.reviewDate = form.reviewDate.value;
          break;
        case "reject":
          sub.status = "Rejected";
          sub.rejectionDate = form.rejectionDate.value;
          break;
        case "comment":
          sub.status = "Commented";
          sub.comment = form.comment.value;
          sub.commentDate = form.commentDate.value;
          break;
        case "resubmit":
          sub.status = "Pending";
          sub.submissionDate = form.resubmissionDate.value;
          sub.targetDate = form.newTargetDate.value;
          sub.resubmissionDate = form.resubmissionDate.value;
          sub.newTargetDate = form.newTargetDate.value;
          break;
      }

      container.style.display = "none";
      saveAndRender();
    };

    container.appendChild(form);
  }

  const exportBtn = document.getElementById("exportBtn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      if (submissions.length === 0) {
        alert("No submissions to export.");
        return;
      }

      const headers = [
        "Drawing Name", "Firm", "Station", "Submission Date", "Target Date", "Status",
        "Approval Date", "Rejection Date", "Comment", "Comment Date", "Resubmission Date", "New Target Date"
      ];

      const escapeCSV = value => `"${String(value).replace(/"/g, '""')}"`;

      const rows = submissions.map(sub => [
        escapeCSV(sub.drawing),
        escapeCSV(sub.firm),
        escapeCSV(sub.station),
        escapeCSV(sub.submissionDate),
        escapeCSV(sub.targetDate),
        escapeCSV(sub.status || "Pending"),
        escapeCSV(sub.approvalDate || ""),
        escapeCSV(sub.rejectionDate || ""),
        escapeCSV(sub.comment || ""),
        escapeCSV(sub.commentDate || ""),
        escapeCSV(sub.resubmissionDate || ""),
        escapeCSV(sub.newTargetDate || "")
      ]);

      const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "submissions.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  renderTable();
});