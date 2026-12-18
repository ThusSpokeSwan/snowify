const slider = document.getElementById('snowSlider');
const levelValue = document.getElementById('levelValue');

chrome.storage.local.get({ snowLevel: 35}, (data) => {

    slider.value = data.snowLevel;
    levelValue.textContent = `${data.snowLevel}%`;

});

slider.addEventListener('input', (e) => {

    const num = Number(e.target.value);
    levelValue.textContent = `${num}%`;

    chrome.storage.local.set({ snowLevel: num });
});