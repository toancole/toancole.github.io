document.addEventListener("DOMContentLoaded", () => {

    const resultsDiv = document.getElementById("search-results");
    const keywordTitle = document.getElementById("keyword-title");
    const input = document.getElementById("searchInput");

    // Lấy từ khóa từ URL (?q=...)
    const params = new URLSearchParams(window.location.search);
    const keyword = params.get("q");

    if (!keyword || keyword.trim() === "") {
        keywordTitle.innerText = "Không có từ khóa tìm kiếm";
        resultsDiv.innerHTML =
            "<p style='color:white'>Vui lòng nhập từ khóa</p>";
        return;
    }

    input.value = keyword;
    keywordTitle.innerText = `Từ khóa: "${keyword}"`;

    fetch("/findtailieu/api/get_posts.php")
        .then(res => res.json())
        .then(posts => {

            if (!Array.isArray(posts)) {
                throw new Error("Dữ liệu không hợp lệ");
            }

            const filtered = posts.filter(p =>
                p.title.toLowerCase().includes(keyword.toLowerCase()) ||
                (p.content || "").toLowerCase().includes(keyword.toLowerCase())
            );

            if (filtered.length === 0) {
                resultsDiv.innerHTML =
                    "<p style='color:white'>Không tìm thấy kết quả</p>";
                return;
            }

            resultsDiv.innerHTML = "";

            filtered.forEach(p => {
                const div = document.createElement("div");
                div.className = "post-item";

                div.innerHTML = `
                    <a href="/findtailieu/post.php?id=${p.id}">
                        ${p.title}
                    </a>
                    <p>
                        ${(p.content || "").substring(0, 160)}...
                    </p>
                `;

                resultsDiv.appendChild(div);
            });
        })
        .catch(err => {
            console.error("Search error:", err);
            resultsDiv.innerHTML =
                "<p style='color:red'>Lỗi tìm kiếm dữ liệu</p>";
        });

    // Cho phép tìm lại ngay trên trang search
    input.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            window.location.href =
                `search.html?q=${encodeURIComponent(input.value)}`;
        }
    });

});
