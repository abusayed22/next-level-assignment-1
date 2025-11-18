
// Soluation - 1
const formatValue = (value:string|number|boolean):string|number|boolean|undefined => {
    if(typeof value ==="string"){
        return value.toUpperCase()
    } else if(typeof value ==="number"){
        return Number(value) *10
    } else if(typeof value === "boolean"){
        return !value
    } else{
        return undefined
    }
}




// Soluation - 2
const getLength = (param: string|unknown[]):number => {
    if(typeof param === "string"){
        return param.length
    }

    return param.length
}




// Soluation - 3
class Person {
    name:string;
    age:number;

    constructor(name:string,age:number){
        this.name = name;
        this.age = age
    }

    getDetails():string{
        
        return `'Name: ${[this.name]}, Age: ${[this.age]}';`
    }
}



// Soluation - 4
interface Books {
    title:string;
    rating: number
}
const filterByRating =(booksArr: Books[]):Books[] => {
    const filteredArray = booksArr.filter((item:Books) => item.rating >= 4)
    return filteredArray;
}



// Soluation - 5
type ActiveUser = {
    id:number;
    name:string;
    email:string;
    isActive:boolean
}
const filterActiveUsers = (users:ActiveUser[]):ActiveUser[] => {
    const activeUsers = users.filter((item:ActiveUser) => item.isActive)
    return activeUsers;
}




// Soluation - 6
interface Book {
    title:string;
    author:string;
    publishedYear:number;
    isAvailable :boolean;
}
const printBookDetails = (book:Book):string => {
    const {title,author,publishedYear,isAvailable} = book
    const bookString = `Title: ${[title]}, Author: ${[author]}, Published: ${[publishedYear]}, Available: ${[isAvailable? 'Yes': 'No']}`
    console.log(bookString);
    return bookString;
}
const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};

printBookDetails(myBook);



// Soluation - 7
const getUniqueValues = (array1:(string|number)[],array2:(string|number)[]):(string |number)[] => {
    
    const uniqueArr:string|number [] = [];

    for (let i = 0; i < array1.length; i++) {
        let isDuplicated = false;

        for (let j = 0; j < uniqueArr.length; j++) {
            if(array1[i] === uniqueArr[j]){
                isDuplicated = true;
                break
            }
        }
        if(!isDuplicated) {
            uniqueArr[uniqueArr.length] = array1[i]
        }
    }


    for (let i = 0; i < array2.length; i++) {
        let isDuplicated = false;
        for (let j = 0; j < uniqueArr.length; j++) {
            if(array2[i] === uniqueArr[j] ){
                isDuplicated = true
            }
        }

        if(!isDuplicated){
            uniqueArr[uniqueArr.length] = array2[i]
        }
    }
    
    return uniqueArr;
}
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
getUniqueValues(array1, array2);





// Soluation - 8
interface Product{
    name:string;
    price:number;
    quantity:number;
    discount?: number;
}
const calculateTotalPrice = (productArr:Product[]):number => {
    let totalPrice = 0;
    const total = productArr.reduce((acc,item:Product) => {
        const itemTotal = (item.price * item.quantity);
        const itemDiscountAmount = item.discount ||0;

        const discountAmount =   (itemTotal*itemDiscountAmount) /100;
        return acc + (itemTotal - discountAmount)
    },0)
    return total;
}

const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];

calculateTotalPrice(products)

