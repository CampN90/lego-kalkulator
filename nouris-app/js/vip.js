const einkaufswert =
    document.getElementById("einkaufswert");

const vipDoppelt =
    document.getElementById("vipDoppelt");

const punkte =
    document.getElementById("punkte");

const wertEuro =
    document.getElementById("wertEuro");

function berechnen(){

    let wert =
        parseFloat(einkaufswert.value) || 0;

    let vipPunkte =
        wert * 7.5;

    if(vipDoppelt.checked){

        vipPunkte =
            vipPunkte * 2;
    }

    let euro =
        vipPunkte / 150;

    punkte.innerText =
        vipPunkte.toFixed(0);

    wertEuro.innerText =
        euro.toFixed(2) + " €";
}

einkaufswert.addEventListener(
    "input",
    berechnen
);

vipDoppelt.addEventListener(
    "change",
    berechnen
);