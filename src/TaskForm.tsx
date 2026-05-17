import { Component } from "react";

type Props = {
    addTask: (task: string) => void;
};

type State = {
    input: string;
};

class TaskForm extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            input: ""
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ input: e.target.value });
    };

    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        this.props.addTask(this.state.input);
        this.setState({ input: "" });
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit} style={{ display: "flex", gap: 10 }}>
                <input
                    value={this.state.input}
                    onChange={this.handleChange}
                    placeholder="Write task..."
                />
                <button type="submit">Add</button>
            </form>
        );
    }
}

export default TaskForm;