const toggleButton =
    document.getElementById("darkModeToggle");

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");
    toggleButton.textContent = "☀️";

}
else if(
    localStorage.getItem("theme") === null &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
){

    document.body.classList.add("dark-mode");
    toggleButton.textContent = "☀️";

}
else{

    toggleButton.textContent = "🌙";

}

toggleButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme", "dark");
        toggleButton.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        toggleButton.textContent = "🌙";

    }

});