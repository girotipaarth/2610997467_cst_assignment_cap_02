const menu = [
  { id: 1, name: "Veg Burger", price: 150, available: true },
  { id: 2, name: "Paneer Pizza", price: 320, available: true },
  { id: 3, name: "French Fries", price: 120, available: true },
  { id: 4, name: "Pasta", price: 280, available: false },
  { id: 5, name: "Cold Coffee", price: 180, available: true }
];

let selectedItemId = 2;
let restaurantName = "Spice Route";
let isStoreOpen = true;
let couponCode = null;
let deliveryNote;
let restaurantInfo = { name: restaurantName, open: isStoreOpen };

const customerName = prompt("Enter your name:");
const quantity = Number(prompt("Enter the quantity of food items ordered:"));
const isRegisteredMember = confirm("Are you a registered member of the restaurant?");

const selectedItem = menu.find(item => item.id === selectedItemId);
console.log(selectedItem);

const availableItemNames = menu.filter(item => item.available).map(item => item.name);
console.log(availableItemNames);

const itemsBelow200 = menu.filter(item => item.price < 200);
console.log(itemsBelow200);

menu.forEach(item => {
  if (item.available) {
    console.log(item.name, item.price);
  }
});

const totalMenuValue = menu.reduce((sum, item) => sum + item.price, 0);
console.log(totalMenuValue);

let totalAmount = 0;
totalAmount += selectedItem.price * quantity;

const isEligibleForMemberDiscount = isRegisteredMember && totalAmount >= 500;

const discount = isEligibleForMemberDiscount
  ? totalAmount * 0.15
  : totalAmount >= 500
  ? totalAmount * 0.05
  : 0;

let finalPayableAmount = totalAmount;
finalPayableAmount -= discount;

alert(
  `Customer Name: ${customerName}\nSelected Food Item: ${selectedItem.name}\nQuantity: ${quantity}\nTotal Amount: ₹${totalAmount}\nDiscount Received: ₹${discount}\nFinal Payable Amount: ₹${finalPayableAmount}`
);