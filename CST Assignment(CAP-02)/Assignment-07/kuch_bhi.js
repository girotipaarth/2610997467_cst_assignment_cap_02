const students = [
  { id: 1, name: "Paarth", marks: 100, attendance: 92 },
  { id: 2, name: "Aditya", marks: 58, attendance: 80 },
  { id: 3, name: "Debanshu", marks: 74, attendance: 88 },
  { id: 4, name: "Arshiya", marks: 91, attendance: 95 },
  { id: 5, name: "Gouri", marks: 60, attendance: 76 }
];

const studentId3 = students.find(student => student.id === 3);
console.log(studentId3);

const studentNames = students.map(student => student.name);
console.log(studentNames);

const highScorers = students.filter(student => student.marks >= 60);
console.log(highScorers);

students.forEach(student => {
  console.log(student.name, student.marks);
});

const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log(totalMarks);

const averageMarks = students.reduce((sum, student) => sum + student.marks, 0) / students.length;
console.log(averageMarks);