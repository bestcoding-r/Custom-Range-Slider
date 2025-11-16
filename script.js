const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const brightnessSlider = document.getElementById('brightnessSlider');
const brightnessValue = document.getElementById('brightnessValue');

volumeSlider.addEventListener('input', function() {
    volumeValue.textContent = this.value + '%';
});

brightnessSlider.addEventListener('input', function() {
    brightnessValue.textContent = this.value + '%';
});