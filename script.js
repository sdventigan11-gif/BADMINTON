console.log("Badminton Hub loaded!");

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

function checkAnswer(answer) {
    const result = document.getElementById("result");

    if (answer === 21) {
        result.textContent = "✅ Correct!";
    } else {
        result.textContent = "❌ Incorrect!";
    }
}