//Task 1

const arr = [2,3,4,5,6,7,8];
const arr2 = [2,3,6,4,7,5,4,4,6,89];

const findQnique = function(arr){
    arr.sort((a,b) => a - b);
    for(let i = 0; i < arr.length;i++){
        if(arr[i] == arr[i + 1]){
            return false;
        }
    }
    return true;
}

console.log(findQnique(arr));
console.log(findQnique(arr2));

//Task 3

let products = [
    {name: "Phone", price: 500, category: "Electronics"},
    {name: "Laptop", price: 1000, category: "Electronics"},
    {name: "Book", price: 20, category: "Books"},
    {name: "Shoes", price: 80, category: "Fashion"}
];

const userChoice = prompt("Enter category Electronics, Books, Fashion","Books");

const filterProducts = products.filter(catg => catg.category == userChoice);
console.log(filterProducts);

//Task 2

const shoppingList = [{
    Pname:"bread",
    quantity:10,
    purchased: false,
},
];

const addProduct = function(name, quantity){
    let isFalse = false;
    for(let i of shoppingList){
        for(let value in i){
            if(i[value] === name){
                isFalse = true;
            }
        }
        
    }
    if(isFalse){
        for(let i of shoppingList){
            for(let value in i){
                if(i[value] === name){
                    i.quantity +=1;
                    break;
                }
            }
        }
        alert("Product quantity +1");
    }
    else{
        const newProduct = {
            Pname:name,
            quantity:Number(quantity),
            purchased: false,
        }
        shoppingList.push(newProduct);
        alert("Product is add to array");
    }
}

const getInfo = function(){

        const flitTrue = shoppingList.filter(i => i.purchased == false);
        const flitFalse = shoppingList.filter(i => i.purchased == true);
        for(let i of flitTrue){
            console.log(i);
        }
        for(let i of flitFalse){
            console.log(i);
        }
    
}
const productPurchased = function(name){
    for(let i of shoppingList){
        for(let product in i){
            if(i[product] == name){
                i.purchased = true;
                alert("Product purchased is true");
                break;
            }
        }
    }
}

while(true){
    const choice = prompt("enter 1, 2, 3", 1);
if(choice == 1){
    const newName = prompt("enter name","bread");
    const newquantity = prompt("enter quantity",1);
    addProduct(newName,newquantity);
}
else if(choice == 2){
    getInfo();
}
else if(choice == 3){
    const product = prompt("enter product name", "bread");
    productPurchased(product);
}
else{
    break;
}
}

console.log(shoppingList);




//Task 4

let students = [
    {name: "John", grades: {math: 90, english: 85, science: 95}},
    {name: "Alice", grades: {math: 95, english: 88, science: 92}},
    {name: "Bob", grades: {math: 80, english: 75, science: 85}}
];

for(let student of students){
    let sumGrades = 0;
    const gradesArr = Object.values(student.grades);
    for(let grade in student.grades){
        sumGrades += student.grades[grade];
    }
    console.log(`avg ${student.name} ${sumGrades / gradesArr.length}`);
}