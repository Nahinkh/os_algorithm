let processes = [
    { pid: 1, at: 0, bt: 7 },
    { pid: 2, at: 2, bt: 4 },
    { pid: 3, at: 4, bt: 1 },
    { pid: 4, at: 5, bt: 4 }
];

let currentTime = 0;
let completed = 0;
let n = processes.length;

let totalTAT = 0;
let totalWT = 0;

// Gantt Chart
let gantt = [];
let timeline = [0];

// Mark all as not completed
processes.forEach(p => {
    p.done = false;
});

while (completed < n) {

    // Find available processes
    let available = processes.filter(p =>
        p.at <= currentTime && !p.done
    );

    // If no process available
    if (available.length === 0) {
        currentTime++;
        continue;
    }

    // Sort by Burst Time
    available.sort((a, b) => a.bt - b.bt);

    // Select shortest job
    let p = available[0];

    // Add to Gantt Chart
    gantt.push(`P${p.pid}`);

    // Completion Time
    p.ct = currentTime + p.bt;

    // Update current time
    currentTime = p.ct;

    // Save timeline
    timeline.push(currentTime);

    // Turnaround Time
    p.tat = p.ct - p.at;

    // Waiting Time
    p.wt = p.tat - p.bt;

    totalTAT += p.tat;
    totalWT += p.wt;

    // Mark completed
    p.done = true;

    completed++;
}

// Output Table
console.log("\nSJF Scheduling Result");

console.log("------------------------------------------------");
console.log("PID\tAT\tBT\tCT\tTAT\tWT");
console.log("------------------------------------------------");

// Sort by PID for display
processes.sort((a, b) => a.pid - b.pid);

processes.forEach(p => {

    console.log(
        `P${p.pid}\t${p.at}\t${p.bt}\t${p.ct}\t${p.tat}\t${p.wt}`
    );
});

console.log("------------------------------------------------");

// Average Times
console.log(
    "\nAverage Turnaround Time:",
    (totalTAT / n).toFixed(2)
);

console.log(
    "Average Waiting Time:",
    (totalWT / n).toFixed(2)
);

// Gantt Chart
console.log("\nGantt Chart:\n");

// Top Bar
let topBar = "";
for (let i = 0; i < gantt.length; i++) {
    topBar += "--------";
}
console.log(topBar);

// Process Line
let processLine = "";
for (let i = 0; i < gantt.length; i++) {
    processLine += `|  ${gantt[i]}  `;
}
processLine += "|";

console.log(processLine);

// Bottom Bar
console.log(topBar);

// Timeline
let timeLineText = "";

for (let i = 0; i < timeline.length; i++) {

    if (timeline[i] < 10) {
        timeLineText += timeline[i] + "       ";
    } else {
        timeLineText += timeline[i] + "      ";
    }
}

console.log(timeLineText);