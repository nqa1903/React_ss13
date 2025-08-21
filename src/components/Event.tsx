import { Component } from 'react'

type Task = {
  id: number;
  task: string;
  completed: boolean;
};

type InitialState = {
  fullName: string;
  todos: Task[];
  task: string; 
};

export default class Event extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      fullName: "Anh",
      task: "",
      todos: [
        { id: 1, task: "Ăn cơm", completed: true },
        { id: 2, task: "Tắm", completed: true },
        { id: 3, task: "Ngủ", completed: false },
      ],
    };
  }

  changeName = () => {
    console.log("Đang gọi event click");
    this.setState({ fullName: "Quang" });
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("Giá trị người dùng : ", e.target.value);
    this.setState({
      task: e.target.value,
    });
  };

  addTask = () => {
    if (this.state.task.trim() === "") return;
    const newTask: Task = {
      id: this.state.todos.length + 1,
      task: this.state.task,
      completed: false,
    };
    this.setState((prevState) => ({
      todos: [...prevState.todos, newTask],
      task: "", 
    }));
  };
  deleteStudent=(id:number)=>{
    console.log("xóa",id);  
    let result = this.state.todos.filter(item => item.id !== id);
    this.setState({
        todos:result,
    })
    /*
        let index = this.state.todos.findIndex(item => item.id === id)
        this.state.todos.splice(index , 1);
        this.setState({
            todos: [...this.state.todos]
        })
    */ 
  }
  render() {
    return (
      <div>
        <h2>Học về event</h2>
        <p>Tên : {this.state.fullName}</p>
        <button onClick={this.changeName}>changeName</button>

        <div>
          <input
            type="text"
            placeholder="Nhập tên việc cần làm"
            value={this.state.task} 
            onChange={this.handleChange}
          />
          <button onClick={this.addTask}>Thêm việc cần làm</button>
        </div>

        <h1>Danh sách việc cần làm</h1>
        <ul>
          {this.state.todos.map((item) => (
            <li key={item.id}>
              Công việc : {item.task} - {item.completed ? "Hoàn thành" : "Chưa hoàn thành"}
              <button onClick={()=>this.deleteStudent(item.id)}>Xóa</button>
              <button>Sửa</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
