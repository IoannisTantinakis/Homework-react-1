import { Component } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

type AppState = {
    tasks: string[];
};

class App extends Component<{}, AppState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            tasks: []
        };
    }

    addTask = (task: string) => {
        if (task.trim() === "") return;

        this.setState({
            tasks: [...this.state.tasks, task]
        });
    };

    deleteTask = (index: number) => {
        this.setState({
            tasks: this.state.tasks.filter((_, i) => i !== index)
        });
    };

    render() {
        const styles: React.CSSProperties = {
            maxWidth: "400px",
            margin: "50px auto",
            padding: "20px",
            fontFamily: "Arial",
            textAlign: "center",
            background: "#f5f5f5",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        };

        return (
            <div style={styles}>
                <h1>THIS IS A VERY SIMPLE TASK MANAGER</h1>
                <TaskForm addTask={this.addTask} />
                <TaskList tasks={this.state.tasks} deleteTask={this.deleteTask} />
            </div>
        );
    }
}

export default App;