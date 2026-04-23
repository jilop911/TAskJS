//1
function kvadrat(a){
    return a * a;
}
console.log(kvadrat(5));


//2 
function delitsaNa3(a){
    if (a % 3 == 0) {
        return true;
    } else {
        return false;
    }
}
console.log(delitsaNa3(9));

//3
function ostatok(a,b){
    return a % b;
}
console.log(ostatok(10,3));

//4
function celsiyVFarengeyt(a){
    return a * 9 / 5 + 32;
}
console.log(celsiyVFarengeyt(0));

//5
function maxIzTrex(a, b, c){
    let max = a;
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;
}
console.log(maxIzTrex(5, 12, 8));

//6
function vVerxniyRegistr(a){
    return a.toUpperCase();
}
console.log(vVerxniyRegistr("privet"));

//7
function deleteProbels(a){
        let str = "";
    for (let i = 0; i < a.length; i++) {
        if (a[i] != " ") {
            str += a[i];
        }
    }
    return str;
}
console.log(deleteProbels("h e l l o"));

//8
function zamenaA_na_O(a){
    let str = "";
    for (let i = 0; i < a.length; i++) {
        if (a[i] == "a") {
            str += "o";
        } else {
            str += a[i];
        }
    }
    return str;
}
console.log(zamenaA_na_O("privet"));

//9
function kolvoSimvolov(a){
       let count = 0;
    for (let сим of a) {
        count++;
    }
    return count;
}
console.log(kolvoSimvolov("hello"));

//10 
function estPodstroka(a, b){
    if (a.includes(b)) {
        return true;
    } else {  
        return false;
    }
}
console.log(estPodstroka("hello", "lo"));

//11
function summaChetnix(a){
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] % 2 == 0) {
            sum += a[i];
        }
    }
    return sum;
}
console.log(summaChetnix([1, 2, 3, 4, 5, 6]));

//12 
function bolsheZadannogo(a, b){
    let count = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] > b) {
            count++;
        }
    }
    return count;
}
console.log(bolsheZadannogo([1, 2, 3, 4, 5, 6], 3));

//13
function deletePerviyi(a){
    a.shift();
    return a;
}
console.log(deletePerviyi([1, 2, 3, 4, 5]));

//14 
function addVNachalo(a, b){
    a.unshift(b);
    return a;
}
console.log(addVNachalo([1, 2, 3, 4, 5], 0));

//15
function maxMassiva(a){
    let max = a[0];
    for (let i = 1; i < a.length; i++) {
        if (a[i] > max) {
            max = a[i];
        }
    }
    return max;
}
console.log(maxMassiva([1, 2, 3, 4, 5]));

//16
function minMassiva(a){
    let min = a[0];
    for (let i = 1; i < a.length; i++) {
        if (a[i] < min) {
            min = a[i];
        }
    }
    return min;
}
console.log(minMassiva([5, 2, 9, 1, 7]));

//17
function reverseMassiv(a){
    let newArr = [];
    for (let i = a.length - 1; i >= 0; i--) {
        newArr.push(a[i]);
    }
    return newArr;
}
console.log(reverseMassiv([1, 2, 3, 4]));

//18
function summaChetnixIndexov(a){
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
        if (i % 2 == 0) {
            sum += a[i];
        }
    }
    return sum;
}
console.log(summaChetnixIndexov([10, 20, 30, 40, 50]));

//19
function copyMassiv(a){
    let newArr = [];
    for (let i = 0; i < a.length; i++) {
        newArr.push(a[i]);
    }
    return newArr;
}
console.log(copyMassiv([1, 2, 3]));

//20
function estElement(a, n){
    for (let i = 0; i < a.length; i++) {
        if (a[i] == n) {
            return true;
        }
    }
    return false;
}
console.log(estElement([1, 2, 3, 4], 3));

//21
let user = {
    name: "Ali",
    age: 18
};
console.log(user);

//22
for (let key in user) {
    console.log(key);
}

//23
for (let key in user) {
    console.log(user[key]);
}

//24
user.city = "Astana";
console.log(user);

//25
delete user.age;
console.log(user);




//26
document.getElementById("text").addEventListener("click", function () {
    this.style.color = "red";
});

//27
document.getElementById("hideBtn").addEventListener("click", function () {
    document.getElementById("text").style.display = "none";
});

//28
document.getElementById("showBtn").addEventListener("click", function () {
    let value = document.getElementById("input1").value;
    document.getElementById("result").innerText = value;
});

//29
document.getElementById("addBtn").addEventListener("click", function () {
    let value = document.getElementById("input2").value;
    let li = document.createElement("li");
    li.innerText = value;
    document.getElementById("list").appendChild(li);
//30
    document.getElementById("input2").value = "";
});
