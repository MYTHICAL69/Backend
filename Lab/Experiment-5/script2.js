// Task 2: Advanced JavaScript — String, Array, and Object Methods

const rawCourse = "  backend development laboratory  ";
const formattedCourse = rawCourse.trim().toUpperCase();

const scores = [78, 85, 92, 69, 95, 88];
const highScores = scores.filter((score) => score >= 85);
const averageScore = (
  scores.reduce((sum, score) => sum + score, 0) / scores.length
).toFixed(2);

const experimentMeta = {
  id: "EXP-05",
  topic: "JavaScript Core",
  batch: "05 (Core)",
  faculty: "Prateek Raj"
};

console.log("=== Experiment 05: Task 2 (Advanced Methods) ===");
console.log("Formatted Course:", formattedCourse);
console.log("All Scores:", scores);
console.log("High Scores (>= 85):", highScores);
console.log("Average Score:", averageScore);
console.log("Metadata Keys:", Object.keys(experimentMeta));
console.log("Metadata Entries:", Object.entries(experimentMeta));
