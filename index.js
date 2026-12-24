const decreasebtn = document.getElementById("decrease");
const resetbtn = document.getElementById("reset");
const increasebtn = document.getElementById("increase");
const countLabel = document.getElementById("count");
let count = 0;

increasebtn.onclick = function() {
    count++;
    countLabel.innerHTML = count;
};
resetbtn.onclick = function() {
    count = 0;
    countLabel.innerHTML = count;
}
decreasebtn.onclick = function() {
    count--;
    countLabel.innerHTML = count;
}