type Props = {
    tasks: string[];
    deleteTask: (index: number) => void;
};

function TaskList({ tasks, deleteTask }: Props) {
    return (
        <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task, index) => (
                <li
                    key={index}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: 10
                    }}
                >
                    {task}
                    <button onClick={() => deleteTask(index)}>DELETE</button>
                </li>
            ))}
        </ul>
    );
}

export default TaskList;