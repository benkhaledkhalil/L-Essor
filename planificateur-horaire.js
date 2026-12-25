
const decreaseBtn = document.getElementById("decreaseBtn");
const countLabel = document.getElementById("countLabel");
const increaseBtn = document.getElementById("increaseBtn");

let count = 1;

const NiveauSelecte = document.getElementById("NiveauSelecte");
const hoursText = document.getElementById("hoursText");
const totalPrice = document.getElementById("totalPrice");

increaseBtn.onclick = function() {
        count++;
        countLabel.textContent = count;
        UpdateTotal();
};

decreaseBtn.onclick = function() {
    if (count > 1) {
        count--;
        countLabel.textContent = count;
        UpdateTotal();
    }
};

function UpdateTotal() {

    let price = Number(NiveauSelecte.value);

    let selectedOption = NiveauSelecte.options[NiveauSelecte.selectedIndex];

    let level = selectedOption.dataset.level;

    let total = count * price;

    hoursText.textContent = `${count} heure(s) - ${level}`;

    totalPrice.textContent = total.toLocaleString("fr-FR");

}

NiveauSelecte.addEventListener("change", UpdateTotal);

UpdateTotal();

