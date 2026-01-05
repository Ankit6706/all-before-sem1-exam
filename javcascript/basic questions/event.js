function grade(){
     let x=prompt("Enter a Number");
        let num1=Number(x);
        let result
        if(num1%2==0){
           alert("Even");
        }
        else {
            alert("Odd")
        }
}
function gradex(){
    alert("This is a Grade Calculator");
        let mark=prompt("Enter your Marks Between 0-100");
        let marks=Number(mark);
        let result
        if(marks<=100 && marks>=90){
            alert("A+");
        }
        else if(marks<=89 && marks>=80){
            alert("A");
        }
        else if(marks<=79 && marks>=70){
            alert("B");
        }
        else if(marks<=69 && marks>=60){
           alert("C");
        }
        else if(marks<=59 && marks>=50){
            alert("D");
        }
        else if(marks<50){
            alert("Fail");
        }
}
function great(){
     alert("Enter three numbers");
        let x=prompt("Enter first number");
        let num1=Number(x);
        let y=prompt("Enter Second number");
        let num2=Number(y);
        let z=prompt("Enter Third number");
        let num3=Number(z);
        if(num1<num2 && num2<num3){
           alert(num3+" is largest");
        }
        else if(num1<num2 && num2>num3){
            alert(num2+" is largest");
        }
        else if(num1>num2 && num2>num3){
            alert(num1+" is largest");
        }
        else if(num1<num2 && num2>num3){
            alert(num2+" is largest");
        }
        else{
         alert("Error");
        }
}