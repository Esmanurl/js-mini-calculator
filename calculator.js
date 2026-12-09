function calculateTip(bill, percent) {
  return (bill * percent) / 100;
}

function kmToMiles(km) {
  return km * 0.621371;
}

// --- Bahşiş hesaplayıcı ---
const billInput = "200";
const tipInput = "20";

const bill = Number(billInput);
const tipPercent = Number(tipInput);

const tipAmount = calculateTip(bill, tipPercent);
const total = bill + tipAmount;

console.log("Bahşiş: " + tipAmount + " TL");
console.log("Toplam: " + total + " TL");

if (tipPercent >= 15) {
  console.log("Cömert bahşiş, teşekkürler!");
} else if (tipPercent >= 10) {
  console.log("Standart bahşiş");
} else {
  console.log("Bahşiş bırakmak ister misiniz?");
}

console.log("--- Birim çevirici ---");

// --- Birim çevirici ---
const kmInput = "5";

const maxKm = Number(kmInput);

for (let km = 1; km <= maxKm; km++) {
  const miles = kmToMiles(km);
  console.log(km + " km = " + miles.toFixed(2) + " mil");
}

function calculateTip(bill, percent) {
  return (bill * percent) / 100;
}

function kmToMiles(km) {
  return km * 0.621371;
}
