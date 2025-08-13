// select elements
const keys = document.querySelectorAll(".button");
const input = document.getElementById("input"); //ورودی عدد
const submit = document.getElementById("submit"); // دکمه ی تایید
const info = document.getElementById("info"); // متن راهنما
const yourTry = document.getElementById("yourTry"); //تلاش های شما
//
let counter = 1;
// keys code
keys.forEach((e) => {
  e.addEventListener("click", () => {
    let key = e.innerHTML; // دکمه ها
    input.value += key;
  });
});

// دکمه ی تایید
submit.addEventListener("click", () => {
  const yourChoice = document.getElementById("yourChoice");
  let ad = document.createElement("p"); //ساختن یک عنصر جدید
  yourChoice.appendChild(ad); // قرار دادن به عنوان فرزند
  ad.classList = "h6 tries mt-3"; //تنظیم کلاس
  ad.innerHTML = input.value;
  yourTry.innerText = counter;
  Game();
  input.value = "";
});

// start btn code
const cpuChoice = document.getElementById("cpuChoice"); // متن نشاندهنده ی عدد انتخابی کامپیوتر
const start = document.getElementById("start"); // دکمه ی شروع
//
start.addEventListener("click", () => {
  cpuChoice.innerHTML = "**";
  start.style.display = "none";
  document.querySelectorAll(".bd").forEach((e) => {
    e.classList.remove("d-none"); // ظاهر کردن دکمه ها
  });
});

// cpu Ai Math code
let Ai = () => {
  let cpuNumber = Math.floor(Math.random() * 100);
  return cpuNumber;
};
// هسته ی بازی
let cpuNumber = Ai();
function Game() {
  inputValue = Number(input.value);
  const tries = document.querySelectorAll(".tries");
  if (tries.length < 11) {
    // راستی آزمایی برای تلاش های انجام شده
    if (inputValue > cpuNumber) {
      info.innerText = "راهنما : عدد انتخابی شما بزرگتر است";
      counter++;
    } else if (inputValue < cpuNumber) {
      info.innerText = "راهنما: عدد انتخابی شما کوچکتر است";
      counter++;
    } else if (inputValue === cpuNumber) {
      cpuChoice.innerText = cpuNumber;
      info.innerText = " عدد انتخابی شما درست است";
      const bgDanger = document.querySelector(".bg-danger"); //انتخاب کانتینر قرمز
      bgP = document.querySelector(".bg-primary"); //انتخاب کانتینر آبی
      bgDanger.classList.remove("bg-danger"); // پاک کردن رنگ قرمز
      bgDanger.classList.add("bg-success"); // اضافه کردن رنگ سبز
      bgP.classList.remove("bg-primary"); // پاک کردن رنگ آبی
      bgP.classList.add("bg-success"); // اضافه کردن رنگ سبز
    } else {
      info.innerText = "فقط عدد وارد کنید"; // راستی آزمایی
    }
  } else {
    info.innerText = "تلاش های شما به 10 بار رسید و نتونستید حدس بزنید";
  }
}
