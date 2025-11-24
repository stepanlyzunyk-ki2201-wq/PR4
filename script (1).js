
let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
showTasks();

input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        let text = input.value.trim();
        if(text === "") return;

        let t = {
            text: text,
            time: new Date().toLocaleString(),
            done: false
        };

        tasks.push(t);
        save();
        showTasks();

        input.value = "";
    }
});

function showTasks(filter = "all"){
    list.innerHTML = "";
    let arr = tasks;

    if(filter === "done") arr = tasks.filter(t => t.done);
    if(filter === "not") arr = tasks.filter(t => !t.done);

    arr.forEach((t, i) => {
        let li = document.createElement("li");

        if(!t.done){
            let ch = document.createElement("input");
            ch.type = "checkbox";
            ch.onclick = () => {
                t.done = true;
                save();
                showTasks(filter);
            };
            li.appendChild(ch);
        }

        let span = document.createElement("span");
        span.textContent = t.text + " (" + t.time + ")";
        if(t.done) span.className = "done";

        span.ondblclick = () => {
            let edit = document.createElement("input");
            edit.value = t.text;
            li.innerHTML = "";
            li.appendChild(edit);
            edit.focus();

            edit.addEventListener("keypress", e => {
                if(e.key === "Enter"){
                    t.text = edit.value.trim();
                    save();
                    showTasks(filter);
                }
            });
        };

        li.appendChild(span);

        let del = document.createElement("button");
        del.textContent = "x";
        del.onclick = () => {
            tasks.splice(i,1);
            save();
            showTasks(filter);
        };
        li.appendChild(del);

        list.appendChild(li);
    });
}

function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("allBtn").onclick = () => showTasks("all");
document.getElementById("doneBtn").onclick = () => showTasks("done");
document.getElementById("notDoneBtn").onclick = () => showTasks("not");
