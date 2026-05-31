//const task = document.createElement("div");
const tasksContainer = document.getElementById("tasks");
const doneTasksContainer = document.getElementById("doneTasks");
const allTasksContainer = document.getElementById("allTasks");
const addTaskButton = document.getElementById("addTaskButton");
const taskInput = document.getElementById("taskInput");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const tasksPercentage = document.getElementById("tasksPercentage");
const progress = document.getElementById("progress");

//const activeButton = document.get("active");
let tasksPercentageNum = 0; 
let completedTasksNumber = 0;
const allButton = document.getElementById("allButton");
const doneButton = document.getElementById("doneButton");

allButton.addEventListener("click", function(){
  doneTasksContainer.classList.add("unactive");
  tasksContainer.classList.remove("unactive");
})


doneButton.addEventListener("click", function(){
  doneTasksContainer.classList.remove("unactive");
  tasksContainer.classList.add("unactive");
})
const tasks = [];


addTaskButton.addEventListener("click", function(){

  if(taskInput.value === ""){
    console.log("can't create a blank task");
  }

  else{
    const taskContent = taskInput.value;
    tasks.push(taskContent);
    const task = document.createElement("div");
    task.className = "w-full p-3 bg-slate-200 rounded-xl shadow-md flex justify-between items-center mt-2";
    task.innerText = taskContent;
    tasksContainer.appendChild(task);





    //try to add a button to finish the task
    
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("class", "w-6 h-6 text-green-500");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M5 12L10 17L19 7");
    path.setAttribute("stroke-width", "2.5");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    svg.appendChild(path);
    const doneTaskButton = document.createElement("button");
    doneTaskButton.appendChild(svg);
    doneTaskButton.className = "cursor-pointer";

    


    //try to add a button to remove that task
    
    const taskRemoveButton = document.createElement("button");

    taskRemoveButton.className = "text-l p-1 cursor-pointer";
    taskRemoveButton.textContent = "X";

    
    const propertiesDiv = document.createElement("div");
    propertiesDiv.appendChild(doneTaskButton);
    propertiesDiv.appendChild(taskRemoveButton);
    propertiesDiv.className = "flex items-center gap-3"
    task.appendChild(propertiesDiv);
    

    doneTaskButton.addEventListener("click", function(){
      doneTasksContainer.appendChild(task);
      doneTaskButton.remove();
      completedTasksNumber++;
      resetVariables();
  
    })

    taskRemoveButton.addEventListener("click", function(){
      if(tasksContainer.classList.contains("unactive")){
        completedTasksNumber--;
        
      }

      task.remove();
      tasks.splice(tasks.indexOf(taskContent), 1);
      
      resetVariables();

    })
    //reseting variables
    taskInput.value = "";

    
      resetVariables();      
    
  }
})


function resetVariables(){
  if(tasks.length ===0 ){
      tasksPercentage.textContent = "0%";
      progress.style.width = 0 + '%';

  }else{
    tasksPercentageNum = (completedTasksNumber/tasks.length) * 100;
    tasksPercentage.textContent = Math.round(tasksPercentageNum) + '%';
    progress.style.width = tasksPercentageNum + '%';
  }
  completedTasks.textContent = completedTasksNumber;
  totalTasks.textContent = tasks.length;
}