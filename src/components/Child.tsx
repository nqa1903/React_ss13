import { Component } from 'react'

type PropsType={
    fullName : string;
}

export default class Child extends Component<PropsType> {
  render() {
    console.log("Giá trị nhận về từ class cha" , this.props);
    /*
        {
            fullName : "Quang Anh"
        }
    */
    // thường dùng destructoring
    const {fullName} = this.props
    return (
      <div>
        class con
        <p>Giá trị fullName : {fullName}</p>
      </div>
    )
  }
}
