const API = "http://localhost:5000";

/* ===========================
   CHECK SERVER STATUS
=========================== */
async function checkServer() {
    try {
        await fetch(API + "/posts");
        console.log("✅ Backend Connected");
    } catch (err) {
        alert("⚠ Backend server is not running!");
    }
}

/* ===========================
   CREATE BLOG POST
=========================== */
async function createPost() {

    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const category = document.getElementById("category").value.trim();

    if (!title || !content || !category) {
        alert("Please fill all fields");
        return;
    }

    await fetch(API + "/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category })
    });

    clearForm();
    loadPosts();
}

/* ===========================
   LOAD BLOG POSTS
=========================== */
async function loadPosts() {

    const container = document.getElementById("posts");
    const loading = document.getElementById("loading");

    container.innerHTML = "";
    if (loading) loading.style.display = "block";

    try {

        const res = await fetch(API + "/posts");
        const posts = await res.json();

        if (loading) loading.style.display = "none";

        if (posts.length === 0) {
            container.innerHTML = "<p>No blog posts yet 🚀</p>";
            return;
        }

        posts.forEach(p => {

            const div = document.createElement("div");
            div.className = "post";

            div.innerHTML = `
                <h3>${p.title}</h3>
                <p>${p.content}</p>
                <small>${p.category} | ${new Date(p.date).toDateString()}</small>
                <br><br>

                <button onclick="editPost('${p._id}')">Edit</button>
                <button onclick="deletePost('${p._id}')">Delete</button>

                <hr>
            `;

            container.appendChild(div);
        });

    } catch (err) {
        if (loading) loading.style.display = "none";
        console.error("Error loading posts:", err);
    }
}

/* ===========================
   DELETE POST
=========================== */
async function deletePost(id) {

    await fetch(API + "/posts/" + id, {
        method: "DELETE"
    });

    loadPosts();
}

/* ===========================
   EDIT POST
=========================== */
async function editPost(id) {

    const res = await fetch(API + "/posts");
    const posts = await res.json();

    const post = posts.find(p => p._id === id);

    document.getElementById("title").value = post.title;
    document.getElementById("content").value = post.content;
    document.getElementById("category").value = post.category;

    const btn = document.getElementById("postBtn");
    btn.innerText = "Update Post";
    btn.onclick = function () {
        updatePost(id);
    };
}

/* ===========================
   UPDATE POST
=========================== */
async function updatePost(id) {

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const category = document.getElementById("category").value;

    await fetch(API + "/posts/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category })
    });

    const btn = document.getElementById("postBtn");
    btn.innerText = "Add Post";
    btn.onclick = createPost;

    clearForm();
    loadPosts();
}

/* ===========================
   CONTACT MESSAGE
=========================== */
async function sendMessage() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill all fields");
        return;
    }

    await fetch(API + "/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
    });

    alert("Message Sent Successfully");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";

    loadMessages();
}

/* ===========================
   LOAD CONTACT MESSAGES
=========================== */
async function loadMessages() {

    const container = document.getElementById("contactMessages");
    if (!container) return;

    const res = await fetch(API + "/contact");
    const messages = await res.json();

    container.innerHTML = "";

    messages.forEach(m => {

        const div = document.createElement("div");
        div.className = "message";

        div.innerHTML = `
            <h4>${m.name}</h4>
            <p>${m.message}</p>
            <small>${m.email}</small>
            <hr>
        `;

        container.appendChild(div);
    });
}

/* ===========================
   CLEAR FORM
=========================== */
function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("category").value = "";
}

/* ===========================
   PAGE LOAD
=========================== */
checkServer();
loadPosts();
loadMessages();