console.log("Portfolio project loaded successfully");
function addPost() {
    let title = document.getElementById("blogTitle").value;
    let content=document.getElementById("blogContent").value;
    let post =document.createElement("div");
    post.innerHTML=
    <h3>${title}</h3>
    <p>${content}</p>
    <button onclick="this.parentElement.remove()">Delete</button>
    <hr>
    ;
    document.getElementById("posts").appendChild(post);
}