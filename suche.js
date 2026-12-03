const input = document.getElementById("setnummer");

input.addEventListener("input", () => {

    input.value = input.value.replace(/\D/g, "");

});


function getNummer(){

    const nummer = input.value.trim();

    if(nummer === ""){

        alert("Bitte Setnummer eingeben");
        return null;
    }

    speichereSuche(nummer);

    return nummer;
}

function openURL(url){

    window.open(url, "_blank");
}

document.getElementById("ebaySold").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.ebay.de/sch/i.html?_fsrp=1&_from=R40&_nkw=lego+${nr}&_sacat=0&LH_BIN=1&LH_PrefLoc=1&LH_ItemCondition=1000&LH_SellerType=2&rt=nc&LH_Sold=1&LH_Complete=1`,
        "_blank"
    );

};

document.getElementById("ebayLowest").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.ebay.de/sch/i.html?_fsrp=1&rt=nc&_from=R40&_nkw=lego+${nr}&LH_BIN=1&_sop=12&LH_PrefLoc=1&LH_ItemCondition=1000&LH_SellerType=2`,
        "_blank"
    );

};

document.getElementById("ebayBest").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.ebay.de/sch/i.html?_fsrp=1&rt=nc&_from=R40&_nkw=lego+${nr}&_sacat=0&LH_BIN=1&LH_PrefLoc=1&LH_ItemCondition=1000&LH_SellerType=2`,
        "_blank"
    );

};

document.getElementById("lego").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    openURL(
        `https://www.lego.com/de-de/product/${nr}`
    );
};

document.getElementById("brickmerge").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    openURL(
        `https://www.brickmerge.de/${nr}-1`
    );
};

document.getElementById("bricklink").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    openURL(
        `https://www.bricklink.com/catalogPG.asp?S=${nr}-1&colorID=0&v=D&viewExclude=Y&cID=Y`
    );
};

document.getElementById("idealo").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=lego+${nr}`,
        "_blank"
    );

};

document.getElementById("geizhals").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://geizhals.de/?fs=lego+${nr}`,
        "_blank"
    );

};

document.getElementById("amazon").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.amazon.de/s?k=lego+${nr}`,
        "_blank"
    );

};

document.getElementById("kleinanzeigen").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.kleinanzeigen.de/s-lego-${nr}/k0`,
        "_blank"
    );

};

document.getElementById("brickeconomy").onclick = () => {

    const nr = getNummer();
    if(!nr) return;

    window.open(
        `https://www.brickeconomy.com/search?query=${nr}`,
        "_blank"
    );

};

function speichereSuche(setnummer){

    let suchen =
        JSON.parse(
            localStorage.getItem("legoSuche")
        ) || [];

    suchen.unshift(setnummer);

    suchen = [...new Set(suchen)];

    suchen = suchen.slice(0,20);

    localStorage.setItem(
        "legoSuche",
        JSON.stringify(suchen)
    );

    ladeHistorie();
}

function ladeHistorie(){

    const liste =
        document.getElementById("suchHistorie");

    liste.innerHTML = "";

    const suchen =
        JSON.parse(
            localStorage.getItem("legoSuche")
        ) || [];

    suchen.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent = item;

        li.onclick = () => {

            document.getElementById("setnummer")
            .value = item;
        }

        liste.appendChild(li);

    });
}


function ladeHistorie(){

    const liste =
        document.getElementById("suchHistorie");

    liste.innerHTML = "";

    const suchen =
        JSON.parse(
            localStorage.getItem("legoSuche")
        ) || [];

    suchen.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent = item;

        li.style.cursor = "pointer";
        li.classList.add("history-item");

        li.addEventListener("click", () => {

            const feld =
                document.getElementById("setnummer");

            feld.value = item;

            feld.focus();

        });

        liste.appendChild(li);

    });
}

li.onclick = () => {

    document.getElementById("setnummer")
    .value = item;

}


