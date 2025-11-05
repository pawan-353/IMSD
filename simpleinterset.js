function FindSimpleinterest()
{
    let p=parseInt(prompt("enter the p value:"));
    let t=parseInt(prompt("enter the t value:"));
    let r=parseInt(prompt("enter the r value:"));
    let SI = (p*t*r)/100;
    alert("Simple INTREST :"+SI);
}
function FindBiggest()
{
    let a=parseInt(prompt("enter the a value:"));
    let b=parseInt(prompt("enter the b value:"));
    let c=parseInt(prompt("enter the c value:"));
    if(a>b&&a>c)
    {
        alert(+a," is Biggest");
    }
    else {
        if(b>c&&b>a){
           alert(+b," is Biggest");
        }
        else{
            alert(+c," is Biggest");
        }
    }
}