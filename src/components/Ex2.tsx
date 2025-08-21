import { Component } from 'react'

type InitialState = {
    id:number,
    name:string,
    date:string,
    address:string,
}

export default class Ex2 extends Component<{} , InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            id : 1,
            name:"Quang Anh",
            date:"21/08/2025",
            address:"HaNoi",
        }
    }
  render() {
    return (
      <div>
            Bài 2 : Thông tin cá nhân
            <p>Id : {this.state.id}</p>
            <p>Họ và tên : {this.state.name}</p>
            <p>Ngày : {this.state.date}</p>
            <p>Địa chỉ : {this.state.address}</p>
      </div>
    )
  }
}
