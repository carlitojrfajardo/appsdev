const input =
document.getElementById("taskInput");


const list =
document.getElementById("taskList");


const total =
document.getElementById("total");



// load saved tasks

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];




// save tasks

function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}



// display tasks

function display(){


list.innerHTML="";


tasks.forEach((task,index)=>{


let li =
document.createElement("li");


li.className="task";


if(task.completed){

li.classList.add("done");

}



li.innerHTML=`

<span onclick="completeTask(${index})">

${task.text}

</span>


<div class="actions">


<button 
class="edit"
onclick="editTask(${index})">

✏

</button>


<button
class="delete"
onclick="deleteTask(${index})">

🗑

</button>


</div>

`;



list.appendChild(li);



});



updateCounter();


}





// add task

function addTask(){


let text =
input.value.trim();



if(text==="") return;



tasks.push({

text:text,

completed:false

});



input.value="";


save();

display();


}





// edit task

function editTask(index){


let update =
prompt(
"Edit task:",
tasks[index].text
);



if(update && update.trim()!==""){


tasks[index].text =
update;


save();

display();


}



}




// delete task

function deleteTask(index){


tasks.splice(index,1);


save();

display();


}





// complete

function completeTask(index){


tasks[index].completed =
!tasks[index].completed;



save();

display();


}





// counter

function updateCounter(){


total.innerHTML =
`${tasks.length} Tasks`;

}



display();