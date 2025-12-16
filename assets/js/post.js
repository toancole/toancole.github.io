// Lấy ID bài viết từ URL
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

// Hàm load bài viết và comment
function loadPost() {
    fetch(`post.php?id=${id}&ajax=1`) // ajax=1 để post.php trả JSON
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            document.getElementById('post-box').innerHTML = `<p style="color:red">${data.error}</p>`;
            return;
        }

        const post = data.post;
        const imgEl = document.getElementById('image');

        // Hiển thị title và content
        document.getElementById('title').textContent = post.title;
        document.getElementById('content').textContent = post.content;

        // Hiển thị ảnh nếu có
        if(post.image && post.image.trim() !== '') {
            imgEl.src = '/findtailieu/uploads/' + post.image;
            imgEl.style.display = 'block';
        } else {
            imgEl.style.display = 'none';
        }

        // Hiển thị comment
        const commentsDiv = document.getElementById('comments');
        commentsDiv.innerHTML = '';
        data.comments.forEach(cmt => {
            const p = document.createElement('p');
            p.classList.add('comment-item'); // giữ màu CSS
            p.innerHTML = `<b>${cmt.name}:</b> ${cmt.comment}`;
            commentsDiv.appendChild(p);
        });
    })
    .catch(err => {
        console.error(err);
        document.getElementById('post-box').innerHTML = `<p style="color:red">Lỗi tải dữ liệu</p>`;
    });
}

// Gọi hàm load ban đầu
loadPost();

// Hàm gửi comment
function send() {
    const name = document.getElementById('name').value.trim();
    const comment = document.getElementById('comment').value.trim();
    if (!name || !comment) return alert('Nhập đủ thông tin');

    fetch(`/findtailieu/api/add_comment.php`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({post_id: id, name: name, comment: comment})
    })
    .then(res => res.json())
    .then(data => {
        if(data.success){
            // Thêm comment mới lên đầu
            const commentsDiv = document.getElementById('comments');
            const p = document.createElement('p');
            p.classList.add('comment-item'); // giữ màu CSS
            p.innerHTML = `<b>${name}:</b> ${comment}`;
            commentsDiv.prepend(p);

            // Xóa nội dung input
            document.getElementById('name').value = '';
            document.getElementById('comment').value = '';
        } else {
            alert(data.error || 'Gửi bình luận thất bại');
        }
    })
    .catch(err => {
        console.error(err);
        alert('Lỗi gửi bình luận');
    });
}
const title = document.getElementById("title").value;
const content = document.getElementById("content").value;
const image = document.getElementById("image").files[0];

const formData = new FormData();
formData.append("title", title);
formData.append("content", content);
if(image) formData.append("image", image);

fetch("/findtailieu/api/add_post.php", {
    method: "POST",
    body: formData
})
.then(res => res.text())
.then(msg => {
    alert(msg);
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("image").value = "";
    loadPosts();
})
.catch(err => console.error(err));
