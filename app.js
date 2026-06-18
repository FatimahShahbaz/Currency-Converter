const Base_Url="https://api.frankfurter.app";
let fromCurr = document.querySelector("select[name='from']");
let toCurr = document.querySelector("select[name='to']");
let dropdowns=document.querySelectorAll(".dropdown select");
let btn=document.querySelector("form button");
let msg=document.querySelector("#msg");
for(let select of dropdowns)
{
    for(curCode in countryList)
    {
        let newOption=document.createElement("option");
        newOption.innerText=curCode;
        newOption.value=curCode;
        if(select.name==="from" && curCode==="USD")
            newOption.selected="selected";
        else if(select.name==="to" && curCode==="PKR")
            newOption.selected="selected";
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>
    {
        updateFlag(evt.target);
     });
}
const updateFlag=(element)=>
{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}
btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    if(amount.value==="" || amount.value<1)
    {
        amount.value="1";
    }
    console.log(amount.value);
    let amtVal=amount.value;
    console.log(amtVal);
    console.log(fromCurr.value);
    let URL=`https://open.er-api.com/v6/latest/${fromCurr.value}`;
    response=await fetch(URL);
    const data = await response.json();
    const convertedAmount = data.rates[toCurr.value] * amtVal;
    msg.innerText=`${amtVal} ${fromCurr.value} = ${convertedAmount} ${toCurr.value}`;

})