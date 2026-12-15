
const sidebar = document.getElementById("sidebar");
const toggleButton = document.getElementById("toggleSidebar");

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

toggleButton.addEventListener("click", function() {
    sidebar.classList.toggle("hidden");
});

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


document.getElementById("openForm").onclick = function() {
    document.getElementById("wasteModal").style.display = "flex";
};


document.getElementById("closeForm").onclick = function() {
    document.getElementById("wasteModal").style.display = "none";
};

// tambah data
document.getElementById("wasteForm").onsubmit = function(e) {

    e.preventDefault();

    let rombel = document.getElementById("rombel").value;
    let nama = document.getElementById("nama").value;
    let gender = document.getElementById("gender").value;
    let jumlah = document.getElementById("jumlah").value;
    let minggu = document.getElementById("minggu").value;
    let jenis = document.getElementById("jenis").value;

    let tabel = document.getElementById("wasteTable");

    let baris = tabel.insertRow();

    baris.innerHTML = `
        <td>${rombel}</td>
        <td>${nama}</td>
        <td>${gender}</td>
        <td>+ ${jumlah} KG ${jenis}</td>
        <td>${minggu}</td>
        <td>${jenis}</td>
    `;

    document.getElementById("wasteForm").reset();

    document.getElementById("wasteModal").style.display = "none";

    alert("Data sampah berhasil ditambahkan!");
};