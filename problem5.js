function  resultReport( marks )
{
      if(!Array.isArray(marks))
      {
        return "Invalid";
      }

      let pass=0,fail=0,sum=0;
      for(const mark of marks)
      {
        sum += mark;
        if(mark >= 40)
        {
            pass++;
        }
        else 
        {
            fail++;
        }
      }

      const finalScore = marks.length === 0 ? 0 : Math.round(sum/marks.length);
      return {
    finalScore:finalScore,
    pass:pass,
    fail:fail
};

}
/*console.log(resultReport([]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12 ,87]));
console.log(resultReport([99]));
console.log(resultReport(100));*/

