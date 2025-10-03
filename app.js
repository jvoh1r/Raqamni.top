function findnumber(){
let robot;
    robot = Math.round(10*(Math.random()));
    let number;
    number = Number(document.getElementById("number").value);
    if(number == robot){
        document.getElementById('result').innerHTML = "yutdingiz"
        document.getElementById('you').innerHTML = number;
        document.getElementById('robot').innerHTML = robot;

    }else{
        document.getElementById('result').innerHTML = "yutqazdingiz"
        document.getElementById('you').innerHTML = number;
        document.getElementById('robot').innerHTML = robot;
    }
}