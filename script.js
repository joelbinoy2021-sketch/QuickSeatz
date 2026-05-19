document.addEventListener('DOMContentLoaded', function() {
    const transportSelect = document.getElementById('transport-select');
    const bgContainer = document.body; // Direct reference to body
    const tagline = document.getElementById('tagline');

    if (transportSelect) {
        transportSelect.addEventListener('change', function() {
            if (this.value === "Train") {
                bgContainer.classList.remove('home-bg');
                bgContainer.classList.add('train-bg');
                if(tagline) tagline.innerText = "Where is the track taking you today?";
            } else {
                bgContainer.classList.remove('train-bg');
                bgContainer.classList.add('home-bg');
                if(tagline) tagline.innerText = "Where are you flying to today?";
            }
        });
    }
});