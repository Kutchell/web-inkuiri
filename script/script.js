
const sidebar = document.getElementById("sidebar");
const toggleButton = document.getElementById("toggleSidebar");

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

// Menyembunyikan dan menampilkan sidebar
toggleButton.addEventListener("click", function() {
    sidebar.classList.toggle("hidden");
});

// Fungsi untuk berpindah halaman
function showPage(pageName) {
    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }
    });
}

// Navigasi sidebar
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        const pageName = link.dataset.page;
        showPage(pageName);
    });
});
