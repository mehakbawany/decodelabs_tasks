let goals = JSON.parse(localStorage.getItem("goals")) || [];

let habits = JSON.parse(localStorage.getItem("habits")) || [];

habits.forEach(function(habit){

    if(habit.streak === undefined){

        habit.streak = 0;

    }

});console.log("EVOLVE is connected");

let goalInput = document.getElementById("goalInput");
let addGoalBtn = document.getElementById("addGoalBtn");
let goalContainer = document.getElementById("goalContainer");

addGoalBtn.addEventListener("click", function(){

    let goalText = goalInput.value;
if(goalText.trim() === ""){

    alert("Please enter a goal");

    return;

}
    let goal = {
        title: goalText,
        completed: false
    };

    goals.push(goal);
displayGoals()
goalInput.value = "";
    console.log(goals);
    updateProgress();
    saveGoals();

console.log(goals);

});
let goalList = document.getElementById("goalList");
function displayGoals(){

    goalList.innerHTML = "";

    goals.forEach(function(goal, index){

        let card = document.createElement("div");
card.classList.add("task-card");
        card.innerHTML = `
            <h3>${goal.title}</h3>

            <p>
                Status: ${goal.completed ? "Completed ✅" : "In Progress"}
            </p>

            <button onclick="completeGoal(${index})">
                Complete
            </button>

            <button onclick="deleteGoal(${index})">
                Delete
            </button>
        `;

        goalList.appendChild(card);

    });

}


let progressText = document.getElementById("progressText");
function updateProgress(){

    let completedGoals = goals.filter(function(goal){

        return goal.completed === true;

    });

    progressText.innerHTML = 
    `Goals Completed: ${completedGoals.length}/${goals.length}`;

}
function completeGoal(index){

    goals[index].completed = true;

    displayGoals();

    updateProgress();
saveData();
}
function deleteGoal(index){

    goals.splice(index,1);

    displayGoals();
    updateProgress();
    saveData();

}
function saveGoals(){

    localStorage.setItem("goals", JSON.stringify(goals));

}
let habitInput = document.getElementById("habitInput");
let addHabitBtn = document.getElementById("addHabitBtn");
let habitList = document.getElementById("habitList");

addHabitBtn.addEventListener("click", function(){

    let habitText = habitInput.value;
if(habitText.trim() === ""){

    alert("Please enter a habit");

    return;

}
    let habit = {
    title: habitText,
    completed: false,
    streak: 0
};

    habits.push(habit);

    displayHabits();
    habitInput.value = "";
    saveData();

});
function displayHabits(){

    habitList.innerHTML = "";

    habits.forEach(function(habit,index){

        let card = document.createElement("div");
card.classList.add("task-card");
        card.innerHTML = `
            <h3>${habit.title}</h3>

            <p>
Status: ${habit.completed ? "Completed ✅" : "Pending"}
</p>

<p>
🔥 Streak: ${habit.streak} days
</p>

            <button onclick="completeHabit(${index})">
                Complete
            </button>

            <button onclick="deleteHabit(${index})">
                Delete
            </button>
        `;

        habitList.appendChild(card);

    });

}
function completeHabit(index){

    habits[index].completed = true;

    habits[index].streak++;

    saveData();

    displayHabits();

}


function deleteHabit(index){

    habits.splice(index,1);

    displayHabits();
saveData();
}
function saveData(){

    localStorage.setItem("goals", JSON.stringify(goals));

    localStorage.setItem("habits", JSON.stringify(habits));

}
displayGoals();
displayHabits();
updateProgress();

let quoteBtn = document.getElementById("quoteBtn");
let quote = document.getElementById("quote");


let quotes = [
    "Small steps create big changes.",
    "Consistency beats motivation.",
    "Your future self will thank you.",
    "Progress is progress, no matter how small.",
    "Keep going, you are building yourself."
];


quoteBtn.addEventListener("click", function(){

    let randomQuote = Math.floor(Math.random() * quotes.length);

    quote.innerHTML = quotes[randomQuote];

});

function updateProgress(){

    let completedGoals = goals.filter(function(goal){

        return goal.completed === true;

    });

    let percentage = 0;

    if(goals.length > 0){

        percentage = Math.round(
            (completedGoals.length / goals.length) * 100
        );

    }

    progressText.innerHTML = 
    `Goals Completed: ${completedGoals.length}/${goals.length}
    <br>
    Progress: ${percentage}%`;

}