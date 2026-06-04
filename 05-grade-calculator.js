// Program 5 — Grade Calculator

function calculateGrade(percentage) {
  if (percentage >= 90 && percentage <= 100) {
    console.log("Grade: A");
  } else if (percentage >= 75 && percentage <= 89) {
    console.log("Grade: B");
  } else if (percentage >= 60 && percentage <= 74) {
    console.log("Grade: C");
  } else if (percentage >= 40 && percentage <= 59) {
    console.log("Grade: D");
  } else if (percentage >= 0 && percentage < 40) {
    console.log("Grade: Fail");
  } else {
    console.log("Invalid percentage.");
  }
}

calculateGrade(82); // Output: Grade: B