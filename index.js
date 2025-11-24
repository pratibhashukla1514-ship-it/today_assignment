
const multiply = (a = 1, b = 1) => a * b;
console.log(multiply(3, 4)); 
console.log(multiply(12));  


const calculate = (num) => ({
    square: num * num,
    cube: num * num * num
});


const people = [
    { 
        name: "Alice",
        address: { 
            city: "New York",
            street: { name: "Broadway", number: 123 }
        }
    },
    { 
        name: "Bob",
        address: { 
            city: "Los Angeles",
            street: { name: "Sunset Boulevard", number: 456 }
        }
    }
];

const result = people.map(({ name, address: { city, street: { name: streetName } } }) => {
    return `${name} lives in ${city} on ${streetName}`;
});

console.log(result);


const profile = { 
    name: "Charlie", 
    age: 29, 
    address: { 
        city: "San Francisco", 
        zipcode: "94101" 
    } 
};

const updates = { 
    age: 30, 
    address: { 
        zipcode: "94109", 
        country: "USA" 
    } 
};


const mergedProfile = {
    ...profile,
    ...updates,
    address: {
        ...profile.address,
        ...updates.address
    }
};

console.log(mergedProfile);



const username = "Pratibha";
const course = "JavaScript";

console.log(`Hello ${username}, welcome to the ${course} course!`);


const isEven = (n) => n % 2 === 0;


const arr1 = [1, 2, 3];
const arr2 = [4, 5];

const resul = [...arr1, ...arr2];

console.log(result); 

const sum = (...nums) => nums.reduce((total, n) => total + n, 0);


const user = {
  name: "Alice",
  age: 22,
  address: {
    city: "Bangalore",
    pin: 560001
  }
};


if (true) {
  let x = 10;
  var y = 20;
}
console.log(y);
console.log(x);


const customer = {
  user: {
    details: {
      email: "test@mail.com"
    }
  }
};
