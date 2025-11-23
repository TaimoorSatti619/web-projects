document.getElementById("load_more").addEventListener("click",function () {
    //select hidden cards
    const hiddenCards = document.querySelectorAll(".card.hidden");

    // show 3 hidden cards
    let count = 0;
    hiddenCards.forEach(card => {
        if(count < 3){
            card.classList.remove("hidden");
            count++;
        }
    });

    if(document.querySelectorAll(".card.hidden").length === 0){
        this.style.display = "none";
    }

});