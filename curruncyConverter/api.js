const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";



const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
// let currCode;



for(let select of dropdowns){
    for(currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name == "from" && currCode === "USD"){
        newOption.selected = "selected";
    }else if(select.name === "to" && currCode === "INR"){
        newOption.selected = "selected";
    }
    select.append(newOption);
}
select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
})

}
const updateFlag = (element)=>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

  try {
    const amount = document.querySelector(".amount input");
    let amtVal = parseFloat(amount.value);
    if (isNaN(amtVal) || amtVal < 1) {
      amtVal = 1;
      amount.value = "1";
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    // ✅ Correct URL (no "/to.json" at the end)
    const URL = `${BASE_URL}/${from}.json`;

    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`Rate fetch failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // ✅ Correct path for rate
    const rate = data[from]?.[to];
    if (typeof rate !== "number") {
      throw new Error(`Rate not found for ${from.toUpperCase()} → ${to.toUpperCase()}`);
    }

    const finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${from.toUpperCase()} = ${finalAmount} ${to.toUpperCase()}`;
    console.log("rate:", rate);
  } catch (err) {
    console.error(err);
    msg.innerText = "Conversion failed. Please try again.";
  }
});


// btn.addEventListener("click",async (evt)=>{
//     evt.preventDefault();
//     let amount = document.querySelector(".amount input");
//   let amtVal = amount.value;
//   if(amtVal === "" || amtVal < 1){
//     amtVal = 1;
//     amount.value = "1";
//   }
// //   console.log(fromCurr.value, toCurr.value);
// const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
// let response =await fetch(URL);
// let data = await response.json();
// let rate = data[toCurr.value.toLowerCase()];

// let finalAmaount = (amtVal * rate);
// msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmaount} ${toCurr.value}`;

 
// console.log(rate)

// });