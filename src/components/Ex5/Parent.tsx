import { Component } from 'react'
import Child from './Child';

type Product ={
    id:number,
    name:string,
    price:number,
    quantity:number,
}

type StateType = {
    product : Product,
}

export default class Parent extends Component<{} , StateType> {
    constructor(props:{}){
        super(props);
        this.state = {
            product: {
                id:1,
                name:"buoi ba roi",
                price:12000,
                quantity:6,
            }
        }
    }
  render() {
    return (
      <div>
        Bài 5
        <Child product={this.state.product}></Child>
      </div>
    )
  }
}
