// Error 1  (grade.html, Line 9):  onsubmit="checkMark()" must be onsubmit="return checkMark()", otherwise the form still submits and the page reloads.
// Error 2  (grade.html, Line 17): onclick="showtable()" must be showTable() (JavaScript is case-sensitive).
// Error 3  (grade.html, Line 19): script src="grades.js" must be "grade.js" (wrong file name).
// Error 4  (grade.js, Line 5):    if (name = "") assigns instead of comparing; use name === "".
// Error 5  (grade.js, Line 9):    isNan() must be isNaN().
// Error 6  (grade.js, Line 14):   mark < 0 && mark > 100 can never be true; use ||.
// Error 7  (grade.js, Line 28):   getElementByID must be getElementById.
// Error 8  (grade.js, Line 30):   style.colour must be style.color.
// Error 9  (grade.js, Line 31):   return true lets the form submit and reload the page, so the result disappears; return false.
// Error 10 (grade.js, Line 38):   loop starts at i = 1 so grade A is skipped; start at i = 0.
// Error 11 (grade.js, Line 42):   innerHtml must be innerHTML.
// Error 12 (grade.js, Line 22):   missing closing brace after the empty-name check — this closed checkMark() too early, so every line after it (mark checks, grade logic, the final return false) became top-level code outside any function. That caused "mark is not defined" errors and an illegal top-level "return false", which is a syntax error that stops the whole script from loading (so no alert ever fires). Fixed by removing the early "}" and closing checkMark() only after its final return false.

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value;
  let mark = document.forms["gradeForm"]["mark"].value;

  // Empty name check 
  if (name.trim() === "") {
    alert("Name must be filled out.");
    return false;
  }

  // part 2: empty mark check
  if (mark.trim() === "") {
    alert("Mark field cannot be empty.");
    return false;
  }
  // Non-numeric check 
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }
  mark = parseInt(mark);
  // Range check 
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  let resultEl = document.getElementById("result"); 
  resultEl.innerHTML = name + " got grade " + grade;

  // part 2: colour by grade 
  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }
  resultEl.style.fontWeight = "bold";
  return false;
}

// part 2 : put a random whole number 0-100 into the mark field
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
  for (let i = 0; i < grades.length; i++) {              // Error 10 fixed: start at 0
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;   // Error 11 fixed
}