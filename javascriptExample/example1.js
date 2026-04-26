function displaySum(x, y, z) {
   let sum = x + y + z;
   console.log(sum);
}


function tempConversion(celsius) {
	let promptText = " Temperature Conversion";
	let answer;
	let done = false;
	
	do {
		if (celsius) {
			promptText = "Enter Celsius temp between 0 & 100 to convert to Fahrenheit";
		} else {
			promptText = "Enter Fahrenheit temp between 0 & 100 to convert to Celsius";
		}
         
		let temp = prompt(promptText);
		console.log(temp);
		if (temp === "" || isNaN(temp) || temp === null) {
			promptText = "Please enter a temperature.";
		} else {
			done = true;
			if (celsius) {
				answer = temp*1.8 +32
			}
			else {
				answer = (temp - 32)/1.8
			}
			console.log(answer);
		}
	} while (! done);
	
	return answer;
}

function CurriedAdd(x) { return function(y){ return x+y} };
let g = CurriedAdd(2);

function Person(firstName, lastName, bDate) { 
// bdate yyyy-mm-dd
         this.firstName = firstName; 
         this.lastName = lastName; 
         this.bDate = new Date(bDate); 
	     this.items = []  // a list of items to purchase
}

function age(birthdate) {
  const today = new Date();
  const age = today.getFullYear() - birthdate.getFullYear() - 
             (today.getMonth() < birthdate.getMonth() || 
             (today.getMonth() === birthdate.getMonth() && today.getDate() < birthdate.getDate()));
  return age;
}

Person.prototype.getAge = function () {
  const today = new Date();
  const birthdate = this.bDate;
  const age = today.getFullYear() - birthdate.getFullYear() - 
             ( today.getMonth() < birthdate.getMonth() || 
              (today.getMonth() === birthdate.getMonth() && 
			   today.getDate() < birthdate.getDate() ) 
			 );
  return age;
};

Person.prototype.getFullName = function() {
	return this.firstName+ ' ' + this.lastName;
};


let p = new Person('Amy' , 'Lee' ,'2004-03-25');
let people = [p];
people.push( new Person('Joe' , 'Jones' ,'2000-04-14'));
people.push( new Person('Lisa' , 'Smith' ,'1999-07-11'));
people.push( new Person('Mark' , 'Smith' ,'2005-09-13'));

people.forEach((elem)=>console.log("Name: ", elem.getFullName(),
									" Age: ",elem.getAge()));
									
function displayNameAge(element) {
	console.log("***********************************");
    console.log("Name: ", element.getFullName(),
									" Age: ",element.getAge());
}	

people.forEach(displayNameAge);
console.log("--- Over 21 ---");
const over21 = people.filter((person)=>person.getAge()>=21);
//over21.forEach(displayNameAge);

//(people.filter((person)=>person.getAge()>=21)).forEach(displayNameAge);

(people.filter((person)=>person.getAge()>=21)).forEach((elem)=>console.log
												("Name: ", elem.getFullName(),
												 " Age: ",elem.getAge()));

(people.find((element)=> element.firstName =="Amy")).items.push("phone");

people[0].items.push("phone");
people[1].items.push("cup");
people[1].items.push("lamp");


function addItem(people,firstName) {
	let msg = "Enter item";
	let item = prompt(msg);
	(people.find((element)=> element.firstName ==firstName)).items.push(item);
}	

function displayPerson(person) {
	console.log('*******************************');
	console.log('Name: ',person.getFullName());
	console.log('Age: ',person.getAge());
	console.log('Items: ',person.items);
	console.log('*******************************');
}

function maxItems(people) {
	let max_item = 0;
	let max_person = "";
	for (let index in people) {
		if (people[index].items.length > max_item) {
			max_item = people[index].items.length;
			max_person = people[index].firstName;
		}
	}
	console.log("Max items: ", max_item," Name: ",max_person);
	
	return {name: max_person, max_items: max_item};
	
}



