const brightnessControl = document.querySelector("#brightness-control");
const brightnessSlider = document.querySelector("#brightness");
const brightnessValue = document.querySelector("#brightness-value");

if (brightnessControl && brightnessSlider && brightnessValue) {
  const updateBrightness = () => {
    const brightness = Number(brightnessSlider.value);
    document.documentElement.style.setProperty("--glow-opacity", brightness / 100);
    brightnessValue.value = `${brightness}%`;
  };

  brightnessSlider.addEventListener("input", updateBrightness);
  updateBrightness();
  brightnessControl.hidden = false;
}
