/* ===== LOGIN ===== */
function login() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if (!user || !pass) {
        document.getElementById("msg").innerText = "Vui lòng nhập đầy đủ thông tin";
        return;
    }

    const formData = new FormData();
    formData.append("username", user);
    formData.append("password", pass);

    fetch("/findtailieu/admin_api/login.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("msg").innerText = "Sai tài khoản hoặc mật khẩu";
        }
    })
    .catch(err => {
        document.getElementById("msg").innerText = "Lỗi kết nối";
        console.error(err);
    });
}

/* ===== LOAD POSTS ===== */
function loadPosts() {
    const postsDiv = document.getElementById("posts");
    if (!postsDiv) return;

    fetch("/findtailieu/api/get_posts.php")
    .then(res => res.json())
    .then(posts => {
        postsDiv.innerHTML = "";
        if (!posts || posts.length === 0) {
            postsDiv.innerHTML = "<p style='color:white'>Chưa có bài đăng</p>";
            return;
        }

        posts.forEach(post => {
            const div = document.createElement("div");
            div.style.background = "#fff";
            div.style.padding = "15px";
            div.style.borderRadius = "10px";
            div.style.marginBottom = "15px";

            div.innerHTML = `
                <h3>
                    <a href="/findtailieu/post.php?id=${post.id}" 
                       target="_blank"
                       style="text-decoration:none;color:#2f3a7a">
                        ${post.title}
                    </a>
                </h3>
                ${post.image ? `<img src="/findtailieu/uploads/${post.image}" style="max-width:200px;border-radius:8px;">` : ""}
                <p>${post.content.substring(0, 120)}...</p>
                <button onclick="showComments(${post.id})" style="margin-top:5px;">Xem bình luận</button>
                <div id="comments-${post.id}" style="margin-top:10px"></div>
            `;
            postsDiv.appendChild(div);
        });
    })
    .catch(err => {
        console.error("Load post lỗi:", err);
        postsDiv.innerHTML = "<p style='color:red'>Lỗi tải bài viết</p>";
    });
}

/* ===== LOAD COMMENTS ===== */
function loadComments(postId) {
    const container = document.getElementById(`comments-${postId}`);
    if(!container) return;

    fetch(`/findtailieu/api/get_comments.php?post_id=${postId}`)
    .then(res => res.json())
    .then(comments => {
        container.innerHTML = '';
        if(!comments || comments.length === 0){
            container.innerHTML = '<p>Chưa có bình luận</p>';
            return;
        }

        comments.forEach(c => {
            const div = document.createElement('div');
            div.style.borderBottom = "1px solid #ccc";
            div.style.padding = "8px 0";
            div.innerHTML = `
                <b>${c.name}</b>: ${c.comment}
                <button onclick="deleteComment(${c.id}, this)" 
                        style="margin-left:10px;color:red;cursor:pointer">
                    Xóa
                </button>
            `;
            container.appendChild(div);
        });
    })
    .catch(err => {
        console.error("Load comments lỗi:", err);
        container.innerHTML = '<p style="color:red">Lỗi tải bình luận</p>';
    });
}

function showComments(postId){
    loadComments(postId);
}

/* ===== DELETE COMMENT ===== */
function deleteComment(commentId, btn){
    if(!confirm("Bạn có chắc muốn xóa bình luận này?")) return;

    const formData = new FormData();
    formData.append("id", commentId);

    fetch('/findtailieu/api/delete_comment.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if(data.success){
            btn.parentElement.remove();
        } else {
            alert("Xóa bình luận thất bại");
        }
    })
    .catch(err => {
        console.error("Delete comment lỗi:", err);
        alert("Xóa bình luận thất bại");
    });
}

/* ===== ADD POST ===== */
function addPost() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const image = document.getElementById("image").files[0];

    if (!title || !content) {
        alert("Vui lòng nhập đầy đủ tiêu đề và nội dung");
        return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    fetch("/findtailieu/admin_api/add_post.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
        document.getElementById("image").value = "";

        loadPosts(); // Load lại bài sau khi đăng
    })
    .catch(err => {
        console.error("Add post lỗi:", err);
        alert("Lỗi khi đăng bài");
    });
}

/* ===== AUTO LOAD ===== */
document.addEventListener("DOMContentLoaded", loadPosts);
