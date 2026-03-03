const summerDate = new Date(Date.UTC(new Date().getUTCFullYear(), 5, 21));

function updateTimer() {

    const now = Date.now();
    const diff = summerDate - now;

    if (diff <= 0) {
        document.body.style.background = 'url("summer.jpg") no-repeat center';
        document.querySelector('.timer').innerHTML =
            '<h1 style="color: green; text-shadow: 0 0 4px black">Лето наступило!</h1>';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.querySelector('.days').textContent = String(days).padStart(2, '0');
    document.querySelector('.hours').textContent = String(hours).padStart(2, '0');
    document.querySelector('.minutes').textContent = String(minutes).padStart(2, '0');
    document.querySelector('.seconds').textContent = String(seconds).padStart(2, '0');
}


setInterval(updateTimer, 1000);
updateTimer();