const API_URL = "https://issue-tracker-system-550d.onrender.com/api";
const token = localStorage.getItem("accessToken");

if (!token) {
    window.location.href = "index.html";
}

const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
};

let isAdmin = false;
let users = [];

// Check Admin Access and Load Users
async function loadUsers() {
    try {
        const response = await fetch(`${API_URL}/users`, { headers });
        const data = await response.json();

        if (response.ok) {
            isAdmin = true;
            users = data.users;
        }
    } catch (error) {
        console.error(error);
    }
}

// Load Dashboard
async function loadDashboard() {
    try {
        let response = await fetch(`${API_URL}/admin/dashboard`, { headers });

        if (response.status === 403) {
            response = await fetch(`${API_URL}/user/dashboard`, { headers });
        }

        const data = await response.json();

        if (!response.ok) throw new Error(data.message);

        document.getElementById("totalIssues").innerText = data.dashboard.total;
        document.getElementById("openIssues").innerText = data.dashboard.open;
        document.getElementById("progressIssues").innerText = data.dashboard.in_progress;
        document.getElementById("closedIssues").innerText = data.dashboard.closed;

    } catch (error) {
        console.error(error);
    }
}

// Create Issue
document.getElementById("issueForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("issueTitle").value;
    const description = document.getElementById("issueDescription").value;
    const priority = document.getElementById("issuePriority").value;

    try {
        const response = await fetch(`${API_URL}/issues`, {
            method: "POST",
            headers,
            body: JSON.stringify({ title, description, priority })
        });

        const data = await response.json();

        document.getElementById("issueMessage").innerText = data.message;

        if (response.ok) {
            document.getElementById("issueForm").reset();
            loadDashboard();
            loadIssues();
        }

    } catch (error) {
        document.getElementById("issueMessage").innerText =
            "Unable to create issue.";
    }
});

// Load Issues
async function loadIssues() {
    try {
        const response = await fetch(`${API_URL}/issues`, { headers });
        const data = await response.json();

        const issuesList = document.getElementById("issuesList");
        issuesList.innerHTML = "";

        if (!response.ok) throw new Error(data.message);

        if (!data.issues || data.issues.length === 0) {
            issuesList.innerHTML = "<p>No issues found.</p>";
            return;
        }

        data.issues.forEach(issue => {
            const card = document.createElement("div");
            card.className = "issue-card";

            card.innerHTML = `
                <h3>${escapeHTML(issue.title)}</h3>
                <p>${escapeHTML(issue.description)}</p>
                <p><strong>Priority:</strong> ${escapeHTML(issue.priority)}</p>
                <p><strong>Status:</strong> ${escapeHTML(issue.status)}</p>
                <p><strong>Issue ID:</strong> ${issue.id}</p>

                <button onclick="editIssue('${issue.id}')">Edit</button>

                <button onclick="deleteIssue('${issue.id}')"
                    style="background:#dc2626;">Delete</button>

                ${isAdmin ? `
                    <button onclick="assignIssue('${issue.id}')"
                        style="background:#7c3aed;">Assign</button>
                ` : ""}

                <hr>

                <h4>Comments</h4>
                <div id="comments-${issue.id}"></div>

                <form onsubmit="addComment(event, '${issue.id}')">
                    <input type="text"
                        id="comment-${issue.id}"
                        placeholder="Write a comment..."
                        required>
                    <button type="submit">Add Comment</button>
                </form>
            `;

            issuesList.appendChild(card);

            loadComments(issue.id);
        });

    } catch (error) {
        console.error(error);
    }
}

// Assign Issue
async function assignIssue(issueId) {

    const email = prompt("Enter the registered user's email:");

    if (!email) return;

    const selectedUser = users.find(
        user => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!selectedUser) {
        alert("User not found. Enter a registered email.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/issues/${issueId}/assign`, {
            method: "PUT",
            headers,
            body: JSON.stringify({
                assigned_to: selectedUser.id
            })
        });

        const data = await response.json();

        alert(data.message || "Assignment completed.");

        if (response.ok) {
            loadIssues();
        }

    } catch (error) {
        alert("Unable to assign issue.");
    }
}

// Edit Issue
async function editIssue(id) {

    const title = prompt("Enter new issue title:");
    if (title === null) return;

    const description = prompt("Enter new description:");
    if (description === null) return;

    const priority = prompt("Enter priority: low, medium or high");
    if (priority === null) return;

    const status = prompt("Enter status: open, in_progress or closed");
    if (status === null) return;

    try {
        const response = await fetch(`${API_URL}/issues/${id}`, {
            method: "PUT",
            headers,
            body: JSON.stringify({
                title,
                description,
                priority: priority.toLowerCase(),
                status: status.toLowerCase()
            })
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            loadDashboard();
            loadIssues();
        }

    } catch (error) {
        alert("Unable to update issue.");
    }
}

// Delete Issue
async function deleteIssue(id) {

    if (!confirm("Are you sure you want to delete this issue?")) return;

    try {
        const response = await fetch(`${API_URL}/issues/${id}`, {
            method: "DELETE",
            headers
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            loadDashboard();
            loadIssues();
        }

    } catch (error) {
        alert("Unable to delete issue.");
    }
}

// Load Comments
async function loadComments(issueId) {
    try {
        const response = await fetch(`${API_URL}/comments/${issueId}`, {
            headers
        });

        const data = await response.json();

        const commentsDiv = document.getElementById(`comments-${issueId}`);

        if (!commentsDiv || !response.ok) return;

        commentsDiv.innerHTML = "";

        data.comments.forEach(comment => {
            const p = document.createElement("p");
            p.textContent = comment.comment;
            commentsDiv.appendChild(p);
        });

    } catch (error) {
        console.error(error);
    }
}

// Add Comment
async function addComment(event, issueId) {

    event.preventDefault();

    const input = document.getElementById(`comment-${issueId}`);
    const comment = input.value.trim();

    if (!comment) return;

    try {
        const response = await fetch(`${API_URL}/comments/${issueId}`, {
            method: "POST",
            headers,
            body: JSON.stringify({ comment })
        });

        const data = await response.json();

        if (response.ok) {
            input.value = "";
            loadComments(issueId);
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Unable to add comment.");
    }
}

// Escape HTML to prevent unsafe user content being interpreted as markup
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("accessToken");
    window.location.href = "index.html";
});

// Initial Loading
async function initializeDashboard() {
    await loadUsers();
    await loadDashboard();
    await loadIssues();
}

initializeDashboard();