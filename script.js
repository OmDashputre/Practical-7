const train = document.getElementById('train');
const moveBtn = document.getElementById('moveBtn');

let position = 0; // initial position
let interval;

moveBtn.addEventListener('click', function() {
    // prevent multiple intervals
    if (interval) clearInterval(interval);

    interval = setInterval(() => {
        if (position >= 540) { // stop at end of track
            clearInterval(interval);
        } else {
            position += 5; // move 5px each step
            train.style.left = position + 'px';
        }
    }, 50); // every 50ms
});
