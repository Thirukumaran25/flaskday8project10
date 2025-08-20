document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");
  const feedbackList = document.getElementById("feedbackList");
  const alertContainer = document.getElementById("alertContainer");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) return;

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message })
      });

      const data = await res.json();

      if (res.ok) {
        showAlert(data.message, "success");
        nameInput.value = "";
        messageInput.value = "";
        loadFeedbacks();
      } else {
        showAlert(data.error || "Error submitting feedback.", "danger");
      }
    } catch (err) {
      showAlert("Network error.", "danger");
    }
  });

  async function loadFeedbacks() {
    const res = await fetch("/api/feedbacks");
    const feedbacks = await res.json();

    feedbackList.innerHTML = feedbacks.map(f => `
      <li class="list-group-item">
        <strong>${f.name}</strong>: ${f.message}
      </li>
    `).join('');
  }

  function showAlert(message, type = "info") {
    const alert = document.createElement("div");
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.role = "alert";
    alert.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    alertContainer.appendChild(alert);

    setTimeout(() => alert.remove(), 5000);
  }

  loadFeedbacks();
});
