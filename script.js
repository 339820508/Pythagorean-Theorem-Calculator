const run = document.getElementById("button");
const inputOne = document.getElementById("inputOne");
const inputTwo = document.getElementById("inputTwo");
const checkBox = document.getElementById("checkBox");
const putput = document.getElementById("output");

output.innerHTML = "Output:"

//clalculates the pythagorean theorem aswell checks if inputs are positive
function calculation(a,b){
  let c = 0;
  if(checkBox.checked == false){
    if(a > 0 && b > 0){
      let cSquared = a**2 + b**2;
      let c = Math.sqrt(cSquared);
      let answer = c;
      return answer;
    }
    else{
      return "error";
    }
  }
// checks if the check box is checked then checks if inputs are positive. if the sheck box is check it also checks witch input is larger so it can properly subtract the values
  if(checkBox.checked && a > b){
    if(a > 0 && b > 0){
      let c = a;
      let missingSideSquared = c**2 - b**2;
      console.log(missingSideSquared);
      let missingSide = Math.sqrt(missingSideSquared);
      console.log(missingSide);
      return missingSide;
    }
    else{
      return "error";
    }
  }
//does the same thing just checks if the second input is larger
  else if(checkBox.checked && b > a){
    if(a > 0 && b > 0){
      let c = b;
      let missingSideSquared = c**2 - a**2;
      console.log(missingSideSquared);
      let missingSide = Math.sqrt(missingSideSquared);
      console.log(missingSide);
      return missingSide;
    }
    else{
      return "error";
    }
  }
  else{
    return "error";
  }
}

//changes the input variable into integers and runs the calculation 
run.onclick = function(){
  output.innerHTML = "Output:"
  let input1 = Number(inputOne.value);
  let input2 = Number(inputTwo.value);
  
  console.log(calculation(input1, input2))
  output.innerHTML = "Output: " + calculation(input1, input2);
}
