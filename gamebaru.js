// === GAME DENGAN INVENTORY SENJATA ===

// Metode umum untuk semua pemain
const MethodPemain = {
    makan: function(porsi) {
        this.energi += porsi;
        tampilkan(`🍗 ${this.nama} makan dan menambah energi ${porsi}!`);
        updateEnergi();
    },

    damage: function(attack) {
        this.energi -= attack;
        tampilkan(`⚔️ ${this.nama} diserang dan kehilangan ${attack} energi!`);
        updateEnergi();

        if (this.energi <= 0) {
            tampilkan(`💀 ${this.nama} KALAH!`);
            gameOver();
        }
    },

    lihatSenjata: function() {
        tampilkan(`🧰 Inventory ${this.nama}:`);
        this.inventory.forEach((s, i) => {
            tampilkan(` - ${i + 1}. ${s.nama} (Damage: ${s.damage})`);
        });
    },

    pilihSenjata: function(nomor) {
        if (nomor < 1 || nomor > this.inventory.length) {
            tampilkan(`❌ Nomor senjata tidak valid untuk ${this.nama}`);
            return;
        }
        this.senjataAktif = this.inventory[nomor - 1];
        tampilkan(`🗡️ ${this.nama} sekarang memakai ${this.senjataAktif.nama}`);
    },

    serang: function(target) {
        if (!this.senjataAktif) {
            tampilkan(`⚠️ ${this.nama} belum memilih senjata!`);
            return;
        }
        tampilkan(`🔥 ${this.nama} menyerang ${target.nama} dengan ${this.senjataAktif.nama}!`);
        target.damage(this.senjataAktif.damage);
    }
};

// Constructor function
function Pemain(nama, energi) {
    this.nama = nama;
    this.energi = energi;
    this.inventory = [];
    this.senjataAktif = null;
    this.makan = MethodPemain.makan;
    this.damage = MethodPemain.damage;
    this.serang = MethodPemain.serang;
    this.lihatSenjata = MethodPemain.lihatSenjata;
    this.pilihSenjata = MethodPemain.pilihSenjata;
}

// Fungsi bantu
function tampilkan(teks) {
    const status = document.getElementById('status');
    status.innerHTML += teks + "<br>";
    status.scrollTop = status.scrollHeight;
}

function updateEnergi() {
    document.getElementById("energi1").textContent = pemain1.energi;
    document.getElementById("energi2").textContent = pemain2.energi;
}

function gameOver() {
    const btns = document.querySelectorAll("button");
    btns.forEach(b => b.disabled = true);
    tampilkan("🎯 Pertarungan selesai!");
}

// Objek senjata
function Senjata(nama, damage) {
    this.nama = nama;
    this.damage = damage;
}

// Buat pemain
let pemain1 = new Pemain('Andi', 10);
let pemain2 = new Pemain('Donny', 11);

// Tambahkan senjata ke inventory
pemain1.inventory.push(
    new Senjata('Pedang Baja', 3),
    new Senjata('Pisau Cepat', 2),
    new Senjata('Palu Besi', 4)
);

pemain2.inventory.push(
    new Senjata('Tombak Panjang', 3),
    new Senjata('Busur Api', 2),
    new Senjata('Kapak Ganas', 5)
);

// Pilih senjata default
pemain1.pilihSenjata(1);
pemain2.pilihSenjata(1);

// Render tombol senjata di HTML
function renderInventory() {
    const inv1 = document.getElementById('inv1');
    const inv2 = document.getElementById('inv2');
    inv1.innerHTML = '';
    inv2.innerHTML = '';

    pemain1.inventory.forEach((s, i) => {
        const btn = document.createElement('button');
        btn.textContent = `${s.nama} (${s.damage})`;
        btn.onclick = () => pemain1.pilihSenjata(i + 1);
        inv1.appendChild(btn);
    });

    pemain2.inventory.forEach((s, i) => {
        const btn = document.createElement('button');
        btn.textContent = `${s.nama} (${s.damage})`;
        btn.onclick = () => pemain2.pilihSenjata(i + 1);
        inv2.appendChild(btn);
    });
}

// Jalankan saat halaman selesai dimuat
window.onload = renderInventory;
