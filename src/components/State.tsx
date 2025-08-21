import { Component } from 'react'

type Task = {
    id:number,
    name:string,
    completed:boolean,
}

type InitialState={
    taskName : string;
    todos : Task[],
    fullName: string,
    isActive:boolean,
}

export default class State extends Component<{} , InitialState> {
    constructor(props:{}){
        super(props);
        this.state={
            taskName:"",
            todos:[
                {id:1 , name:"Anh" , completed:false},
                {id:2 , name:"Quang" , completed:true}
            ],
            fullName:"A",
            isActive:true,
        }
    }
  render() {
    return (
      <div>
        Học về state
        <p>Tên : {this.state.fullName}</p>
        <p>{this.state.isActive ? "Hoạt động" : "Offline"}</p>
        <ul>{this.state.todos.map((item ) => (
            <>
                <li key={item.id}>Tên : {item.name}</li>
                <li>Hoàn thành : {item.completed ? "hoàn thành" : "chưa hoàn thành"}</li>
            </>
        ))}</ul>
      </div>
    )
  }
}
