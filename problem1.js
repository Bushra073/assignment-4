function totalFine( fare )
{
   if(typeof fare !== 'number' || fare<=0)
   {
    return 'Invalid';
   }
   else 
   {
    let serviceCharge = 30;
    let surcharge = fare * 0.20;
    let total = fare + surcharge + serviceCharge;
    return total;
   }
}
// console.log(totalFine(200));
// console.log(totalFine(0));
// console.log(totalFine(50));
// console.log(totalFine(552));
// console.log(totalFine(-35));
// console.log(totalFine("65"));
// console.log(totalFine("Gorib tai ticket katinai"));
          



