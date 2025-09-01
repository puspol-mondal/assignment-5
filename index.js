document.getElementById("call-btn").addEventListener("click", function (e) {
  const dail = document.getElementById("dail-num").innerText;
  const text = document.getElementById("al-text").innerText;

  const coinStr = document.getElementById("coin-count");
  const coin = parseInt(coinStr.innerText);
  const str = text + " " + dail;
  alert(str);
  coinStr.innerText = coin - 20;
});

document.getElementById("hert-ic").addEventListener("click", function () {
  const count = document.getElementById("hert");
  const coin = parseInt(count.innerText);
  count.innerText = coin + 1;
});
const cpBtn = document
  .getElementById("copy-btn")
  .addEventListener("click", function () {
    const dail = document.getElementById("dail-num").innerText;
    navigator.clipboard
      .writeText(dail)
      .then(() => {
        alert("Copied: " + dail);
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  });
