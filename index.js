//global
let balance = 0;
let transactions = [];
let h4 = document.querySelector("h4");
let amountInput = document.querySelector("input");
let table = document.querySelector("tbody");
//كدا balance بيجي من الجافا اسكربت

//array تضم كل العمليات الي تمت عالسيستم واي عمليه هتتخزن علي شكل object
//هنا قبل ما اصفر الtransations واخدها من اليوزر
// let transactions = [
//     {
// beforeBalance:5000,
// amount:3000,
// type:"withdraw",
// afterBalance :2000,
//     },
//         {
// beforeBalance:5000,
// amount:1000,
// type:"deposit",
// afterBalance :6000,
//     },
//         {
// beforeBalance:5000,
// amount:1000,
// type:"withdraw",
// afterBalance :4000,
//     },

// ];

//show data
let showBalance = () => {
  h4.innerHTML = balance;
};
showBalance();

//add addDeposit
let addDeposit = () => {
  let amount = +amountInput.value; //use + for Convert text to number
  let newTransactions = {
    beforeBalance: balance,
    amount: amount,
    type: "deposit",
    afterBalance: balance + amount,
  };
  transactions.push(newTransactions);
  showTransactions();
  balance += amount;
  showBalance();
  amountInput.value = ""; // to clear thr input after add number
};

//withdraw
let withdraw = () => {
  let amount = +amountInput.value;
  let newTransactions = {
    beforeBalance: balance,
    amount: amount,
    type: "withdraw",
    afterBalance: balance - amount,
  };
  transactions.push(newTransactions);
  showTransactions();
  transactions.push(newTransactions);

  if (balance > amount) {
    balance -= amount;
    showBalance();
    amountInput.value = "";
  } else {
    alert("Your balance is  zero");
  }
};

//show Transactions in table in tbody
let showTransactions = () => {
  //لازم قبل اي for each نكلير الداتا القديمه
  table.innerHTML = "";
  transactions.forEach((el, index) => {
    //+عشان يضيف القيمه الجديده عالقديمه
    table.innerHTML += ` 
<tr>
<td>${index + 1}</td>
<td>${el.beforeBalance}</td>
<td>${el.amount}</td>
<td>${el.type}</td>
<td>${el.afterBalance}</td>


</tr>

`;
  });
};

showTransactions();
