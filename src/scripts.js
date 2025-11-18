class ToDoClass {
    constructor() {
        this.tasks = [];
        const storedTasks = localStorage.getItem('TASKS');
        if (storedTasks) {
            this.tasks = JSON.parse(storedTasks);
        } else {
            this.tasks = [
                { task: 'Go to Dentist', isComplete: false },
                { task: 'Do gardening', isComplete: true },
                { task: 'Clean the House', isComplete: false }
            ];
        }
        this.loadTasks();
        this.addEventListeners();
    }

    loadTasks() {
        let tasksHTML = this.tasks.reduce((html, task, index) => html +=
        this.generateTaskHTML(task, index), '');
        document.getElementById('taskList').innerHTML = tasksHTML;
        localStorage.setItem('TASKS', JSON.stringify(this.tasks));
    };

    addEventListeners() {
        document.getElementById('addTask').addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                this.addTaskClick();
            }
        });
    }

    generateTaskHTML(task, index) {
        return `
        <li class="list-group-item checkbox">
            <div class="row">
                <div class="col-md-1 col-xs-1 col-lg-1 col-sm-1 checkbox">
                    <label>
                        <input id="toggleTaskStatus" type="checkbox"
                        onchange="toDo.toggleTaskStatus(${index})" value="" class=""
                        ${task.isComplete ? 'checked' : ''}>
                    </label>
                </div>
                <div class="col-md-10 col-xs-10 col-lg-10 col-sm-10 task-text
                ${task.isComplete ? 'completed' : ''}">
                    ${task.task}
                </div>
                <div class="col-md-1 col-xs-1 col-lg-1 col-sm-1 delete-icon-area">
                    <a class="" href="/" onClick="toDo.deleteTask(event, ${index})">
                        <i id="deleteTask" class="delete-icon glyphicon glyphicon-trash"></i>
                    </a>
                </div>
            </div>
        </li>
        `;
    }

    toggleTaskStatus(index) {
        this.tasks[index].isComplete = !this.tasks[index].isComplete;
        this.loadTasks();
    }

    deleteTask(event, index) {
        event.preventDefault();
        this.tasks.splice(index, 1);
        this.loadTasks();
    }

    addTaskClick() {
        let target = document.getElementById('addTask');
        this.addTask(target.value);
        target.value = '';
    }

    addTask(task) {
        let newTask = {
            task,
            isComplete: false
        };
        let parentDiv = document.getElementById('addTask').parentElement;
        if (task.trim() === '') {
            parentDiv.classList.add('has-error');
        } else {
            parentDiv.classList.remove('has-error');
            this.tasks.push(newTask);
            this.loadTasks();
        }
    }
}

let toDo;
window.addEventListener("load", () => {
    toDo = new ToDoClass();
});