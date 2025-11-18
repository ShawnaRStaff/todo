'use strict';

var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var ToDoClass = function () {
    function ToDoClass() {
        _classCallCheck(this, ToDoClass);

        this.tasks = [];
        var storedTasks = localStorage.getItem('TASKS');
        if (storedTasks) {
            this.tasks = JSON.parse(storedTasks);
        } else {
            this.tasks = [{ task: 'Go to Dentist', isComplete: false }, { task: 'Do gardening', isComplete: true }, { task: 'Clean the House', isComplete: false }];
        }
        this.loadTasks();
        this.addEventListeners();
    }

    _createClass(ToDoClass, [{
        key: 'loadTasks',
        value: function loadTasks() {
            var _this = this;

            var tasksHTML = this.tasks.reduce(function (html, task, index) {
                return html += _this.generateTaskHTML(task, index);
            }, '');
            document.getElementById('taskList').innerHTML = tasksHTML;
            localStorage.setItem('TASKS', JSON.stringify(this.tasks));
        }
    }, {
        key: 'addEventListeners',
        value: function addEventListeners() {
            var _this2 = this;

            document.getElementById('addTask').addEventListener('keypress', function (event) {
                if (event.key === 'Enter') {
                    _this2.addTaskClick();
                }
            });
        }
    }, {
        key: 'generateTaskHTML',
        value: function generateTaskHTML(task, index) {
            return '\n        <li class="list-group-item checkbox">\n            <div class="row">\n                <div class="col-md-1 col-xs-1 col-lg-1 col-sm-1 checkbox">\n                    <label>\n                        <input id="toggleTaskStatus" type="checkbox"\n                        onchange="toDo.toggleTaskStatus(' + index + ')" value="" class=""\n                        ' + (task.isComplete ? 'checked' : '') + '>\n                    </label>\n                </div>\n                <div class="col-md-10 col-xs-10 col-lg-10 col-sm-10 task-text\n                ' + (task.isComplete ? 'completed' : '') + '">\n                    ' + task.task + '\n                </div>\n                <div class="col-md-1 col-xs-1 col-lg-1 col-sm-1 delete-icon-area">\n                    <a class="" href="/" onClick="toDo.deleteTask(event, ' + index + ')">\n                        <i id="deleteTask" class="delete-icon glyphicon glyphicon-trash"></i>\n                    </a>\n                </div>\n            </div>\n        </li>\n        ';
        }
    }, {
        key: 'toggleTaskStatus',
        value: function toggleTaskStatus(index) {
            this.tasks[index].isComplete = !this.tasks[index].isComplete;
            this.loadTasks();
        }
    }, {
        key: 'deleteTask',
        value: function deleteTask(event, index) {
            event.preventDefault();
            this.tasks.splice(index, 1);
            this.loadTasks();
        }
    }, {
        key: 'addTaskClick',
        value: function addTaskClick() {
            var target = document.getElementById('addTask');
            this.addTask(target.value);
            target.value = '';
        }
    }, {
        key: 'addTask',
        value: function addTask(task) {
            var newTask = {
                task: task,
                isComplete: false
            };
            var parentDiv = document.getElementById('addTask').parentElement;
            if (task.trim() === '') {
                parentDiv.classList.add('has-error');
            } else {
                parentDiv.classList.remove('has-error');
                this.tasks.push(newTask);
                this.loadTasks();
            }
        }
    }]);

    return ToDoClass;
}();

var toDo = void 0;
window.addEventListener("load", function () {
    toDo = new ToDoClass();
});
//# sourceMappingURL=scripts.js.map