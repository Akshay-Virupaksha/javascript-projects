const inputBox = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyMsg  = document.getElementById('emptyMsg');

function updateEmptyState() {
  const noTasks = taskList.children.length === 0;
  emptyMsg.style.display = noTasks ? 'block' : 'none';
}

function showPopup(message) {
  const popup = document.getElementById("popupMsg");
  popup.textContent = message;
  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.remove("show");
  }, 2000);
}

function addTask() {
  if (inputBox.value === '') {
    showPopup('Please enter a task...');
  } else {
    let listItem = document.createElement('li');
    listItem.textContent = inputBox.value;

    let span = document.createElement('span');
    span.textContent = '\u00d7';
    listItem.appendChild(span);

    taskList.appendChild(listItem);
  }

  inputBox.value = '';
  saveTasks();
  updateEmptyState();
}

taskList.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveTasks();
        updateEmptyState();
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveTasks();
        updateEmptyState();
    }
},  false); 

function saveTasks() {
    localStorage.setItem('tasks', taskList.innerHTML);
}

function loadTasks() {
    taskList.innerHTML = localStorage.getItem('tasks')
    }

loadTasks();
updateEmptyState();

