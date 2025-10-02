const tambahBtn = document.getElementById("tambah");
const daftarTugas = document.getElementById("daftar-tugas");

// Ambil data dari localStorage saat pertama kali load
document.addEventListener("DOMContentLoaded", () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => {
        tambahTugas(task.judul, task.mapel, task.deadline);
    });
});

tambahBtn.addEventListener("click", () => {
    const judul = document.getElementById("judul").value;
    const mapel = document.getElementById("mapel").value;
    const deadline = document.getElementById("deadline").value;

    if (judul && mapel && deadline) {
        tambahTugas(judul, mapel, deadline);
        simpanKeLocalStorage(judul, mapel, deadline);

        // Kosongkan input
        document.getElementById("judul").value = "";
        document.getElementById("mapel").value = "";
        document.getElementById("deadline").value = "";
    } else {
        alert("Isi semua field dulu!!");
    }
});

// Fungsi tambah tugas ke DOM
function tambahTugas(judul, mapel, deadline) {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    taskDiv.innerHTML = `
        <div>
            <strong>${mapel}</strong><br>
            ${judul}<br>
            Deadline: ${deadline}
        </div>
        <button class="hapus">Hapus</button>
    `;

    daftarTugas.appendChild(taskDiv);

    // Tombol hapus
    taskDiv.querySelector(".hapus").addEventListener("click", () => {
        taskDiv.remove();
        hapusDariLocalStorage(judul, mapel, deadline);
    });
}

// Fungsi simpan data ke localStorage
function simpanKeLocalStorage(judul, mapel, deadline) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ judul, mapel, deadline });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Fungsi hapus dari localStorage
function hapusDariLocalStorage(judul, mapel, deadline) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => !(task.judul === judul && task.mapel === mapel && task.deadline === deadline));
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
