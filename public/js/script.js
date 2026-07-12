function update(){const total=document.querySelectorAll("#list li").length;
const done=document.querySelectorAll("#list input:checked").length;
document.getElementById("count").innerText=`Total Tasks: ${total} | Completed: ${done}`;}
function addTask(){const t=document.getElementById("task");
if(!t.value.trim())return;
const li=document.createElement("li");
li.innerHTML=`<input type="checkbox"> ${t.value}`;
li.querySelector("input").onchange=update;
document.getElementById("list").appendChild(li);
t.value="";update();}
document.querySelectorAll("#list input").forEach(i=>i.onchange=update);update();