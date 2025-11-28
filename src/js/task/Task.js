export class TaskTracker {
  constructor() {
    console.log('TaskTracker загружен!');
    this.tasks = [];
    this.input = document.querySelector('.tracker-text');
    this.allTasksContainer = document.querySelector('.all-task');
    this.pinnedContainer = document.querySelector('.pin');
    this.setupEventListeners();
    this.renderAllSections();
  }

  handleEnterPress() {
    if (this.input.value.trim() === '') {
      this.showError();
    } else {
      this.addTask(this.input.value.trim());
      this.input.value = '';
    }
  }

  setupEventListeners() {
    this.input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.handleEnterPress();
      }
    });

    this.input.addEventListener('input', () => {
      this.input.setCustomValidity('');
      this.filterTasks();
    });
  }

  showError() {
    this.input.setCustomValidity('Поле не заполнено');
    this.input.reportValidity();
  }

  addTask(text) {
    const task = {
      id: Date.now(),
      text: text,
      pinned: false,
    };
    this.tasks.push(task);
    this.input.value = '';
    this.filterTasks();
    this.updatePinnedSection();
  }

  filterTasks() {
    const serchText = this.input.value.trim().toLowerCase();
    const unpinnedTasks = this.tasks.filter(task => !task.pinned);

    this.allTasksContainer.textContent = '';
    if (serchText === '') {
      if (unpinnedTasks.length === 0) {
        this.showNoTasksMessage('No tasks found');
      } else {
        unpinnedTasks.forEach(task => {
          const taskElement = this.createTaskElement(task);
          this.allTasksContainer.append(taskElement);
        });
      }
    } else {
      const filteredTasks = unpinnedTasks.filter(task =>
        task.text.toLowerCase().startsWith(serchText)
      );
      if (filteredTasks.length === 0) {
        this.showNoTasksMessage('No tasks found');
      } else {
        filteredTasks.forEach(task => {
          const taskElement = this.createTaskElement(task);
          this.allTasksContainer.append(taskElement);
        });
      }
    }
  }

  showNoTasksMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'no-tasks-message';
    messageElement.textContent = message;
    this.allTasksContainer.appendChild(messageElement);
  }

  createTaskElement(task) {
    const taskElement = document.createElement('div');
    taskElement.className = 'task-item';
    taskElement.dataset.id = task.id;

    const taskText = document.createElement('div');
    taskText.className = 'task-text';

    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;
    textSpan.className = 'task-content';

    const toggleIcon = document.createElement('div');
    toggleIcon.className = `task-toggle ${task.pinned ? 'pinned' : ''}`;

    taskText.append(textSpan);
    taskText.append(toggleIcon);
    taskElement.append(taskText);

    toggleIcon.addEventListener('click', (event) => {
      event.stopPropagation();
      this.togglePin(task.id);
    });

    return taskElement;
  }

  renderAllSections() {
    this.filterTasks();
    this.updatePinnedSection();
  }

  togglePin(taskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.pinned = !task.pinned;
      this.renderAllSections();
    }
  }

  updatePinnedSection() {
    const pinnedTasks = this.tasks.filter(task => task.pinned);
    this.pinnedContainer.textContent = '';

    if (pinnedTasks.length === 0) {
      const noTasksText = document.createElement('div');
      noTasksText.className = 'no-tasks';
      noTasksText.textContent = 'No pinned tasks';
      this.pinnedContainer.append(noTasksText);
    } else {
      pinnedTasks.forEach(task => {
        const taskElement = this.createTaskElement(task);
        this.pinnedContainer.append(taskElement);
      })
    }
  }
}