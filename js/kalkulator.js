const ek = document.getElementById("ek");
const vk = document.getElementById("vk");
const paket = document.getElementById("paket");

function berechnen(){

    let EK = parseFloat(ek.value) || 0;
    let VK = parseFloat(vk.value) || 0;

    let ebayGebuehr = VK * 0.1428 + 0.42;
    let anzeige = VK * 0.0238;

    let versand = 0;

    if(paket.value !== "auto"){
        versand = parseFloat(paket.value);
    }
    else{
        if(EK <= 20){
            versand = 4.19;
        }
        else if(EK <= 80){
            versand = 6.19;
        }
        else{
            versand = 7.69;
        }
    }

    let nk = ebayGebuehr + anzeige + versand;

    let gewinn = VK - EK - nk;

    let gewinnProzent = EK === 0
        ? 0
        : (((VK - nk) / EK) - 1) * 100;

    let mr = VK === 0
        ? 0
        : versand / ((VK + versand + 0.42) * 1.1247) * 100;

    let breakEven =
        ((EK + versand + 0.42) / 0.8334);

    document.getElementById("ebayGebuehr").innerText =
        ebayGebuehr.toFixed(2) + " €";

    document.getElementById("anzeigeGebuehr").innerText =
        anzeige.toFixed(2) + " €";

    document.getElementById("versand").innerText =
        versand.toFixed(2) + " €";

    document.getElementById("nk").innerText =
        nk.toFixed(2) + " €";

    document.getElementById("gewinn").innerText =
        gewinn.toFixed(2) + " €";

    document.getElementById("gewinnProzent").innerText =
        gewinnProzent.toFixed(2) + "%";

    document.getElementById("mr").innerText =
        mr.toFixed(2) + "%";

    document.getElementById("breakeven").innerText =
        breakEven.toFixed(2) + " €";
}

ek.addEventListener("input", berechnen);
vk.addEventListener("input", berechnen);
paket.addEventListener("change", berechnen);


document.getElementById("setnummer")
.addEventListener("change", () => {

    const nummer =
        document.getElementById("setnummer").value;

    const bild =
        document.getElementById("setBild");

    bild.src =
        `https://img.bricklink.com/ItemImage/SN/0/${nummer}-1.png`;

    bild.style.display = "block";

});