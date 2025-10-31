function Pemain(nama, energi) {
    let pemain = {};
    pemain.nama = nama;
    pemain.energi = energi;

    pemain.makan = function(porsi) {
        this.energi += porsi;
        console.log('Halo ${this.nama}, selamat makan');
    }

    pemain.damage = function(attack) {
        this.energi -= attack;
        console.log('Halo ${this.nama}, energi berkurang');

    }

    return pemain;
}

let pemain1 = Pemain('Andy', 10);
let pemain2 = Pemain('Donny', 11); 


