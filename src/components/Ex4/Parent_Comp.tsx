import { Component } from 'react'
import Children_Comp from './Children_Comp'

type StateType = {
  fullName: string;
};

export default class Parent_Comp extends Component<{} , StateType>{
    constructor(props:{}){
        super(props);
        this.state={
            fullName : "Anh Quang",
        }
    }
    render() {
    return (
      <div>
        Bài 4 :
        Họ và tên bên component Cha : {this.state.fullName}
        <Children_Comp name={this.state.fullName}></Children_Comp>
      </div>
    )
  }
}
