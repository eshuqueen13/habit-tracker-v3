const habitInput =
document.getElementById("habitInput");

const addHabitBtn =
document.getElementById("addHabitBtn");

const habitHeader =
document.getElementById("habitHeader");

const tableBody =
document.getElementById("tableBody");

let habits =
JSON.parse(
localStorage.getItem("habits")
) || [];

let trackerData =
JSON.parse(
localStorage.getItem("trackerData")
) || {};

function saveData(){

localStorage.setItem(
"habits",
JSON.stringify(habits)
);

localStorage.setItem(
"trackerData",
JSON.stringify(trackerData)
);

}function renderTable(){

habitHeader.innerHTML =
"<th>Day</th>";

habits.forEach((habit,index)=>{

habitHeader.innerHTML += `
<th>
${habit}
<br><br>

<button
class="delete-habit"
onclick="deleteHabit(${index})">

Delete

</button>

</th>
`;

});

tableBody.innerHTML = "";

for(let day=1; day<=30; day++){

let row = `
<tr>

<td class="day-cell">

Day ${day}

</td>
`;

habits.forEach(habit=>{

const key =
`${habit}-${day}`;

const checked =
trackerData[key]
? "checked"
: "";

row += `
<td>

<input
type="checkbox"
class="checkbox"
data-key="${key}"
${checked}
>

</td>
`;

});

row += "</tr>";

tableBody.innerHTML += row;

}

attachCheckboxEvents();
renderSummary();
function renderSummary(){

const summaryContent =
document.getElementById(
"summaryContent"
);

if(habits.length===0){

summaryContent.innerHTML =
"No habits added yet.";

return;

}

let html = "";

habits.forEach(habit=>{

let completed = 0;

for(let day=1; day<=30; day++){

const key =
`${habit}-${day}`;

if(trackerData[key]){

completed++;

}

}

const percent =
Math.round(
(completed/30)*100
);

html += `
<div class="summary-item">

<h3>${habit}</h3>

<p>
Completed: ${completed}/30 Days
</p>

<p>
Success Rate: ${percent}%
</p>

</div>
`;

});

summaryContent.innerHTML =
html;

}
}
addHabitBtn.addEventListener(
"click",
()=>{

const habit =
habitInput.value.trim();

if(habit===""){

alert(
"Please enter a habit"
);

return;

}

if(habits.includes(habit)){

alert(
"Habit already exists"
);

return;

}

habits.push(habit);

saveData();

renderTable();

habitInput.value="";

}
);

function deleteHabit(index){

const habitName =
habits[index];

habits.splice(index,1);

Object.keys(trackerData)
.forEach(key=>{

if(
key.startsWith(
habitName + "-"
)
){

delete trackerData[key];

}

});

saveData();

renderTable();

}function attachCheckboxEvents(){

document
.querySelectorAll(".checkbox")
.forEach(box=>{

box.addEventListener(
"change",
function(){

const key =
this.dataset.key;

trackerData[key] =
this.checked;

saveData();
renderSummary();

}
);

});

}renderTable();