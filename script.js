function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;

  document.getElementById("clock").innerText = `${hours}:${minutes} ${ampm}`;

 const day = now.getDate().toString().padStart(2, "0");
const month = (now.getMonth() + 1).toString().padStart(2, "0");
const year = now.getFullYear();
document.getElementById("date").innerText = `${day}/${month}/${year}`;

}
document.getElementById("toggleMode").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const btn = document.getElementById("toggleMode");
  if (document.body.classList.contains("dark")) {
    btn.innerText = "🌙";
  } else {
    btn.innerText = "☀️";
  }
});
setInterval(updateClock, 1000);
updateClock();
