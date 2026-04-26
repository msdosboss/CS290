
// CS 290 – Student Data Examples
// Exploring .forEach(), .map(), and .filter() with different data structures

// 🧍 Student 1: Ava with a simple list of classes
const student1 = {
  name: "Ava",
  age: 20,
  classes: ["art", "history", "biology"]
};

// .forEach() prints each class
console.log("student1.classes with .forEach()");
student1.classes.forEach(course => {
  console.log("- " + course);
});

// .map() creates a new array of uppercase class names
const loudClasses = student1.classes.map(course => course.toUpperCase());
console.log("\n.map() to UPPERCASE:", loudClasses);

// .filter() keeps only classes containing 'bio'
const scienceClasses = student1.classes.filter(course => course.includes("bio"));
console.log("\n .filter() to find science:", scienceClasses);

//************
// Student 2: Ben with grades for each class
//************
const student2 = {
  name: "Ben",
  age: 21,
  classes: ["math", "chemistry", "philosophy"],
  grades: [
    { title: "math", grade: 90 },
    { title: "chemistry", grade: 76 },
    { title: "philosophy", grade: 84 }
  ]
};

// .forEach() prints each course and grade
console.log("\n student2.grades with .forEach()");
student2.grades.forEach(entry => {
  console.log(entry.title + ": " + entry.grade + "%");
});

// .filter() to find strong grades
const strongGrades = student2.grades.filter(entry => entry.grade > 85);
console.log("\n Grades > 85:");
strongGrades.forEach(entry => {
  console.log(entry.title + ": " + entry.grade + "%");
});

// .map() extracts just the numeric grades
const gradeValues = student2.grades.map(entry => entry.grade);
console.log("\n Extracted Grade Values:", gradeValues);

//************
// Student 3: Zoe with multiple assignments per class
//************

const student3 = {
  name: "Zoe",
  age: 19,
  classes: [
    {
      title: "psychology",
      grades: [
        { assignment: "Paper 1", grade: 88 },
        { assignment: "Quiz", grade: 91 }
      ]
    },
    {
      title: "literature",
      grades: [
        { assignment: "Essay", grade: 73 },
        { assignment: "Presentation", grade: 68 }
      ]
    },
    {
      title: "computer science",
      grades: [
        { assignment: "Lab 1", grade: 94 },
        { assignment: "Final Project", grade: 98 }
      ]
    }
  ]
};

// Loop over each class and its assignments
console.log("\n student3 – Grades by Class and Assignment:");
student3.classes.forEach(course => {
  console.log("\n" + course.title + ":");
  course.grades.forEach(entry => {
    console.log("  " + entry.assignment + " – " + entry.grade + "%");
  });
});
