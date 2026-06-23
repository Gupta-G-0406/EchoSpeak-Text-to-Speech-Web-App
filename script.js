const msg = new SpeechSynthesisUtterance();
let voices = [];
const voicesDropdown = document.querySelector('[name="voice"]');
const options = document.querySelectorAll('[type="range"], [name="text"]');
const speakButton = document.querySelector("#speak");
const stopButton = document.querySelector("#stop");

// Fetch and populate voices
function populateVoices() {
  voices = speechSynthesis.getVoices();

  voicesDropdown.innerHTML = voices
    .map(
      (voice) => `<option value="${voice.name}">
        ${voice.name} (${voice.lang})
      </option>`,
    )
    .join("");
}

populateVoices();
speechSynthesis.onvoiceschanged = populateVoices;
// Set selected voice
function setVoice() {
  msg.voice = voices.find((voice) => voice.name === this.value);
  toggle();
}
// Speak or restart speech
function toggle(startOver = true) {
  speechSynthesis.cancel();
  if (startOver) {
    if (!msg.text.trim()) return;
    speechSynthesis.speak(msg);
  }
}
// Update rate, pitch, and text dynamically
function setOption() {
  msg[this.name] = this.value;
  toggle();
}

// Set initial text
msg.text = document.querySelector('[name="text"]').value;

voicesDropdown.addEventListener("change", setVoice);
options.forEach((option) => option.addEventListener("change", setOption));
speakButton.addEventListener("click", toggle);
stopButton.addEventListener("click", () => toggle(false));
