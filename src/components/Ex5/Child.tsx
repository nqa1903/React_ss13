import { Component } from 'react'

type Product = {
    id : number,
    name : string,
    price : number,
    quantity : number,
}

type PropsType = {
    product : Product,
}

export default class Child extends Component<PropsType> {
  render() {
    const{id , name  , price , quantity} = this.props.product;
    return (
      <div>
        Dữ liệu trong component con
        <p>id : {id}</p>
        <p>product name : {name}</p>
        <p>price : {price}đ</p>
        <p>quantity : {quantity}</p>
      </div>
    )
  }
}
