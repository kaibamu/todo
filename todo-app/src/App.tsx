import { useState, FormEvent } from 'react';
import "./App.css";
import Title from "./components/Title";
import AddTask from './components/AddTask';
import Filter from './components/Filter';
import TaskList from './components/TaskList';
import { Task, FilterType } from './types';

function App() {
  const [inputTask, setInputTask] = useState('');
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [id, setId] = useState(1);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputTask === '') return;

    const newTask: Task = {
      id: id,
      name: inputTask,
      isDone: false,
    };

    setTaskList([...taskList, newTask]);
    setId(id + 1);
    setInputTask('');
  };
  const handleTaskChange = (taskId: number) => {
    const newTaskList = taskList.map((task) => {
      if (task.id === taskId) {
        return { ...task, isDone: !task.isDone };
      }
      return task;
    });
    setTaskList(newTaskList);
  };

  // タスクを削除
  const handleRemoveTask = (taskId: number) => {
    const newTaskList = taskList.filter(
      (task) => task.id !== taskId
    );
    setTaskList(newTaskList);
  };
  const handleAllRemoveTask = (tasksToRemove: Task[]) => {
    if (window.confirm(`完了済みタスクをすべて削除してもよいですか？`)) {
      setTaskList(newTaskList);
    }
  };

  return (
    <>
      <div className="todo">
      <Title str="ToDo App" />
      <AddTask
          inputTask={inputTask}
          setInputTask={setInputTask}
          handleSubmit={handleSubmit}
        />
        <hr />
        <Filter onChange={setFilter} value={filter} />
        <TaskList
          taskList={taskList}
          filter={filter}
          handleTaskChange={handleTaskChange}
          handleRemoveTask={handleRemoveTask}
          handleAllRemoveTask={handleAllRemoveTask}
        />
      </div>
    </>
  );
}

export default App;