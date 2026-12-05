// Task 1: Basic JavaScript — Arrays, Objects, and Functions

const student = {
  name: "Dhruv Puravia",
  sapId: "590018681",
  course: "Backend Development (CSFS3008P)",
  skills: ["HTML5", "CSS3", "JavaScript", "Node.js", "Python"]
};

function greetStudent(profile) {
  return `Hello, ${profile.name} (SAP ID: ${profile.sapId}) — Welcome to ${profile.course}!`;
}

function listSkills(skills) {
  return skills.map((skill, index) => `${index + 1}. ${skill}`);
}

console.log("=== Experiment 05: Task 1 (Basic JavaScript) ===");
console.log(greetStudent(student));
console.log("Skills:");
listSkills(student.skills).forEach((item) => console.log(" ", item));
