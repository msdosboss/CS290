const pets = {
    dogs: [
        {name: "Max", color: "Black", age: 8},
        {name: "Goldie", color: "Gold", age: 1},
        {name: "Leo", color: "Brown", age: 2}
    ],
    cats: [
        {name: "Washington", color: "Black", age: 8},
        {name: "Larry", color: "Orange", age: 1},
        {name: "Minnie", color: "White", age: 2}
    ],
    birds: [
        {name: "Tweety", color: "Yellow", age: 35}
    ]
}

let petOwners = [
    {
        name: "Jane Doe",
        dogs: [
            {name: "Max", color: "Black", age: 8},
            {name: "Goldie", color: "Gold", age: 1},
        ],
        cats: [
            {name: "Washington", color: "Black", age: 8},
            {name: "Larry", color: "Orange", age: 1},
        ],
        birds: []
    },
    {
        name: "John Doe",
        dogs: [
            {name: "Leo", color: "Brown", age: 2}
        ],
        cats: [
            {name: "Minnie", color: "White", age: 2}
        ],
        birds: [
            {name: "Tweety", color: "Yellow", age: 35}
        ]
    }
]

pets.cats.forEach(kitty => {console.log(kitty.name + " " + kitty.age)})
pets.dogs.forEach(pup => {console.log(pup.name + " " + pup.age)})

let youngDogs = pets.dogs.filter(dog => {return dog.age < 3})

console.log(youngDogs)

console.log(numCats(petOwners))

function numCats(petOwners){
    let sum = 0;
    petOwners.forEach(person =>
        {sum = sum + person.cats.length;}
    );
    return sum;
}
