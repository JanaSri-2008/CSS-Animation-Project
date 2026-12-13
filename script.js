
function startAnimation() {

    let name = document.getElementById("userName").value;

    let box = document.getElementById("animatedBox");

    if (name.trim() === "") {
        box.innerHTML = "Please enter your name!";
        return;
    }

    box.innerHTML = "Welcome, " + name + "!";

    // Remove previous animation
    box.classList.remove("animate");

    // Restart animation
    void box.offsetWidth;

    // Trigger animation
    box.classList.add("animate");
}
