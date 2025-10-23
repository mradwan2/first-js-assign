//1
// var x = Number(window.prompt("enter the number"));
// window.alert(x);



//2
// var x = Number(window.prompt("enter the number"));
// if(x%3 == 0 && x%4 == 0){
//     console.log("yes");
    
// }else{
//     console.log("no");
// }




//3
// var x = Number(window.prompt("enter the first number"));
// var y = Number(window.prompt("enter the second number"));
// if(x > y){
//     console.log(x);
    
// }else{
//     console.log(y);
// }




//4
// var x = Number(window.prompt("enter the number"));
// if(x < 0){
//          console.log("negative");
        
//      }else{
//          console.log("positive");
//      }



//5
// var x = Number(window.prompt("enter the first number"));
// var y = Number(window.prompt("enter the second number"));
// var z = Number(window.prompt("enter the third number"));
// if(x > y && x > z){
//     console.log("the max number is "+x);
// }
// else if(y > x && y > z){
//     console.log("the max number is "+x);
// }
// else{
//     console.log("the max number is "+z);
// }

// if(x < y && x < z){
//     console.log("the min number is "+x);
// }
// else if(y < x && y < z){
//     console.log("the min number is "+x);
// }
// else{
//     console.log("the min number is "+z);
// }




//6
// var x = Number(window.prompt("enter the number"));
// if(x%2 == 0){
//          console.log("even");
        
//      }else{
//          console.log("odd");
//      }




//7
// var x = window.prompt("enter the character");
// if(x == 'a' || x == 'e' || x == 'i' || x == 'o' || x == 'u'){

//     console.log("vowel");
    
// }else{
//     console.log("constant");
// }



//8
// var x = Number(window.prompt("enter the number"));
// for(var i =1 ; i<=x ; i++){
//     console.log(i);
    
// }



//9
// var x = Number(window.prompt("enter the number"));
// for(var i =0 ; i <= x*12 ; i+=x){
//     console.log(i);
// }




//10
// var x = Number(window.prompt("enter the number"));
// for(var i =1 ; i<=x ; i++){

//     if(i%2 == 0){
//         console.log(i);
//     }
    
// }




//11
// var x = Number(window.prompt("enter the first number"));
// var y = Number(window.prompt("enter the second number"));
// console.log(x**y);





//12
// var x = Number(window.prompt("enter the first grade"));
// var y = Number(window.prompt("enter the second grade"));
// var z = Number(window.prompt("enter the third grade"));
// var d = Number(window.prompt("enter the forth grade"));
// var h = Number(window.prompt("enter the fifth grade"));
// var total = x+y+z+d+h;
// var avg = (x+y+z+d+h)/5;
// var percentage = (x+y+z+d+h)/100;
// console.log("the total is "+total);
// console.log("the average is "+avg);
// console.log("the average is "+percentage);




//13
// var x = Number(window.prompt("enter the month"));
// if(x == 1 || x == 3 || x == 5 || x == 7 || x == 9 || x == 11 ){

//     console.log("days in month are 31");
    
// }else if(x == 2){
//     console.log("days in month are 28");
// }else{
//     console.log("days in the month are 30");
// }



// 14
// var physics = Number(window.prompt("enter the first mark"));
// var chemistry = Number(window.prompt("enter the second mark"));
// var biology = Number(window.prompt("enter the third mark"));
// var math = Number(window.prompt("enter the forth mark"));
// var computer = Number(window.prompt("enter the fifth mark"));
// if(physics >= 90){
//     console.log('your grade is A');
// }else if(physics >= 80){
//     console.log('your grade is B');
// }else if(physics >= 70){
//     console.log('your grade is C');
// }else if(physics >= 60){
//     console.log('your grade is D');
// }else if(physics >= 50){
//     console.log('your grade is E');
// }else{
//     console.log('your grade is F');
// }
// if(chemistry >= 90){
//     console.log('your grade is A');
// }else if(chemistry >= 80){
//     console.log('your grade is B');
// }else if(chemistry >= 70){
//     console.log('your grade is C');
// }else if(chemistry >= 60){
//     console.log('your grade is D');
// }else if(chemistry >= 50){
//     console.log('your grade is E');
// }else{
//     console.log('your grade is F');
// }
// if(biology >= 90){
//     console.log('your grade is A');
// }else if(biology >= 80){
//     console.log('your grade is B');
// }else if(biology >= 70){
//     console.log('your grade is C');
// }else if(biology >= 60){
//     console.log('your grade is D');
// }else if(biology >= 50){
//     console.log('your grade is E');
// }else{
//     console.log('your grade is F');
// }
// if(math >= 90){
//     console.log('your grade is A');
// }else if(math >= 80){
//     console.log('your grade is B');
// }else if(math >= 70){
//     console.log('your grade is C');
// }else if(math >= 60){
//     console.log('your grade is D');
// }else if(math >= 50){
//     console.log('your grade is E');
// }else{
//     console.log('your grade is F');
// }
// if(computer >= 90){
//     console.log('your grade is A');
// }else if(computer >= 80){
//     console.log('your grade is B');
// }else if(computer >= 70){
//     console.log('your grade is C');
// }else if(computer >= 60){
//     console.log('your grade is D');
// }else if(computer >= 50){
//     console.log('your grade is E');
// }else{
//     console.log('your grade is F');
// }





// 15
// var x = Number(window.prompt("enter the month"));
// switch(x){
//     case 1 :
//         console.log("the total days of month are 31")
//         break;
//     case 2 :
//         console.log("the total days of month are 28")
//         break;
//     case 3 :
//         console.log("the total days of month are 30")
//         break;
//     case 4 :
//         console.log("the total days of month are 31")
//         break;
//     case 5 :
//         console.log("the total days of month are 30")
//         break;
//     case 6 :
//         console.log("the total days of month are 31")
//         break;
//     case 7 :
//         console.log("the total days of month are 30")
//         break;
//     case 8 :
//         console.log("the total days of month are 31")
//         break;
//     case 9 :
//         console.log("the total days of month are 30")
//         break;
//     case 10 :
//         console.log("the total days of month are 31")
//         break;
//     case 11:
//         console.log("the total days of month are 30")
//         break;
//     case 12:
//         console.log("the total days of month are 31")
//         break;
        
// }





// 16
// var x = window.prompt("enter the character");
// switch(x){
//     case 'a':
//         console.log("vowel");
//         break;
//     case 'e':
//         console.log("vowel");
//         break;
//     case 'i':
//         console.log("vowel");
//         break;
//     case 'o':
//         console.log("vowel");
//         break;
//     case 'u':
//         console.log("vowel");
//         break;
//     default:
//         console.log("constant");
// }




// 17
// var a = Number(window.prompt("enter the first number"));
// var b = Number(window.prompt("enter the second number"));
// switch (true) {
//     case a > b:
       
//        console.log("the max num is "+a);
//        break;
//     case a < b:
//         console.log("the max num is "+b);
//        break;
//     case a == b:
//         console.log("equal");
//  }




// 18
// var x = Number(window.prompt("enter the number"));
// switch(x % 2){
//     case 0:
//         console.log("even");
//         break;
//     default:
//         console.log("odd");
         
// }



// 19
// var x = Number(window.prompt("enter the number"));
// var zero = 0;
// switch (true) {  
//     case x > zero:  
//         console.log(x + " is positive.");  
//         break;  
//     case x < zero :  
//         console.log(x + " is negative.");  
//         break;  
//     case x == zero:  
//         console.log(x + " is zero.");  
//         break;  
//     default:  
//         console.log("Invalid input.");  
// }  
 



// 20
var operator =window.prompt("which operation do you wanna do?(+ | - | * | /)");
var x = Number(window.prompt("enter the first number"));
var y = Number(window.prompt("enter the second number"));

switch (operator) {  
    case '+':  
       console.log(x+y);
        break;  
    case '-':  
        console.log(x-y);
        break;  
    case '*':  
       console.log(x*y);  
        break;  
    case '/':  
        if (y !== 0) {  
            console.log(x/y);  
        } else {  
            console.log("Error: Division by zero has no solution");  
        
        }  
        break;  
    default:  
        console.log("Invalid operator");  
         
}  