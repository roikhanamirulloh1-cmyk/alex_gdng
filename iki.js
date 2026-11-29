// Iki API gratis sing isih aktif
async function download() {
  let link = document.getElementById('link').value;
  // Numpang API tikwm.com
  let res = await fetch(`https://www.tikwm.com/api/?url=${link}`);
  let data = await res.json();
  // Langsung download video tanpa watermark
  window.open(data.data.play, '_blank');
}