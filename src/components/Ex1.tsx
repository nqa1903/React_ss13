import { Component } from 'react'

type InitialState = {
    name:string
}

export default class Ex1 extends Component<{} , InitialState>{
    constructor(props:{}){
        super(props);
        this.state={
            name:"Ngô Quang Anh"
        }
    }
  render() {
    return (
      <div>
        Bài 1 : 
        Họ và tên : {this.state.name}
      </div>
    )
  }
}
