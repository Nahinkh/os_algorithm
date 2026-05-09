let processes = [
    { pid: 1, at: 0, bt: 4 },
    { pid: 2, at: 1, bt: 3 },
    { pid: 3, at: 2, bt: 2 }
];

// Sort by Arrival Time
processes.sort((a, b) => a.at - b.at);

let currentTime = 0;

let totalTAT = 0;
let totalWT = 0;

// For Gantt Chart
let gantt = [];
let timeline = [0];

// FCFS Calculation
for (let i = 0; i < processes.length; i++) {

    // CPU Idle Condition
    if (currentTime < processes[i].at) {
        currentTime = processes[i].at;
        timeline.push(currentTime);
    }

    // Add process to Gantt chart
    gantt.push(`P${processes[i].pid}`);

    // Completion Time
    processes[i].ct = currentTime + processes[i].bt;

    // Update current time
    currentTime = processes[i].ct;

    // Save timeline
    timeline.push(currentTime);

    // Turnaround Time
    processes[i].tat = processes[i].ct - processes[i].at;

    // Waiting Time
    processes[i].wt = processes[i].tat - processes[i].bt;

    totalTAT += processes[i].tat;
    totalWT += processes[i].wt;
}

// Output Table
console.log("\nFCFS Scheduling Result");

console.log("------------------------------------------------");
console.log("PID\tAT\tBT\tCT\tTAT\tWT");
console.log("------------------------------------------------");

processes.forEach(p => {

    console.log(
        `P${p.pid}\t${p.at}\t${p.bt}\t${p.ct}\t${p.tat}\t${p.wt}`
    );
});

console.log("------------------------------------------------");

// Average Times
console.log(
    "\nAverage Turnaround Time:",
    (totalTAT / processes.length).toFixed(2)
);

console.log(
    "Average Waiting Time:",
    (totalWT / processes.length).toFixed(2)
);

// Gantt Chart
console.log("\nGantt Chart:\n");

// Top Bar
let topBar = "";
for (let i = 0; i < gantt.length; i++) {
    topBar += "--------";
}
console.log(topBar);

// Process Names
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