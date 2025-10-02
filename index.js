// Step 1: Students ka array of objects
const students = [
  { name: "Ali", score: 85 },
  { name: "Sara", score: 72 },
  { name: "Ayesha", score: 91 },
  { name: "Hamza", score: 64 },
  { name: "Zainab", score: 47 }
];

// Step 2: Function to calculate grades and total score
function processStudents(students) {
  let totalScore = 0;

  for (let i = 0; i < students.length; i++) {
    let grade;

    totalScore += students[i].score; // sabka score add karo

    if (students[i].score >= 90) {
      grade = "A";
    } else if (students[i].score >= 80) {
      grade = "B";
    } else if (students[i].score >= 70) {
      grade = "C";
    } else if (students[i].score >= 60) {
      grade = "D";
    } else {
      grade = "F";
    }

    console.log(`${students[i].name} got grade ${grade}`);
  }

  return totalScore; // total score function se wapis bhejna
}

// Step 3: Function to calculate average
function calculateAverage(totalScore, numberOfStudents) {
  return totalScore / numberOfStudents;
}

// Step 4: Call functions
let total = processStudents(students);
let averageScore = calculateAverage(total, students.length);

console.log(`The average class score is: ${averageScore}`);