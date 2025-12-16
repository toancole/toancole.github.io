document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       SEARCH (Enter → search.html)
    =============================== */
    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                const q = searchInput.value.trim();
                if (q !== "") {
                    window.location.href =
                        "search.html?q=" + encodeURIComponent(q);
                }
            }
        });
    }

    /* ===============================
       SLIDER POST
    =============================== */
    const postList = document.getElementById("post-list");
    if (!postList) return;

    let posts = [];
    let currentIndex = 0;
    let sliderInterval = null;

    fetch("/findtailieu/api/get_posts.php")
        .then(res => res.json())
        .then(data => {

            if (!Array.isArray(data) || data.length === 0) {
                postList.innerHTML =
                    "<p style='color:white'>Chưa có bài viết</p>";
                return;
            }

            // chỉ lấy tối đa 5 bài
            posts = data.slice(0, 5);

            renderPost(currentIndex);

            sliderInterval = setInterval(nextPost, 3000);
        })
        .catch(err => {
            console.error(err);
            postList.innerHTML =
                "<p style='color:red'>Lỗi tải bài viết</p>";
        });

    function nextPost() {
        currentIndex = (currentIndex + 1) % posts.length;
        slideTo(currentIndex);
    }

    function slideTo(index) {
        const oldSlide = postList.querySelector(".slider-post");

        if (oldSlide) {
            oldSlide.classList.remove("slide-in");
            oldSlide.classList.add("slide-out");

            setTimeout(() => {
                renderPost(index);
            }, 400);
        } else {
            renderPost(index);
        }
    }

    function renderPost(index) {
        const p = posts[index];

        postList.innerHTML = `
            <div class="slider-post slide-in">
                ${p.image ? `
                    <img src="/findtailieu/uploads/${p.image}" alt="${p.title}">
                ` : ""}

                <a href="post.php?id=${p.id}">
                    ${p.title}
                </a>

                <p>
                    ${(p.content || "").substring(0, 150)}...
                </p>
            </div>
        `;
    }

});
