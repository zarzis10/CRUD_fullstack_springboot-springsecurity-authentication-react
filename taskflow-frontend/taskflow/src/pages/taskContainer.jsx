import Header from "../components/header/header";
import TaskInput from "../components/taskinput/taskInput";
import TaskList from "../components/taskList/taskList";


export default function TaskContainer() {

    return(
        <main>
            <Header />
            <TaskInput />
            <TaskList />
        </main>
    );
}