import { Component } from 'react'
// import Parent from './components/Parent'
import State from './components/State'
import Event from './components/Event'
import Ex1 from './components/Ex1'
import Ex2 from './components/Ex2'
import Ex3 from './components/Ex3'
import Parent_Comp from './components/Ex4/Parent_Comp'
import Parent from './components/Ex5/Parent'
import ListPost from './components/Ex6/ListPost'
import Ex7 from './components/Ex7'
import Ex9 from './components/Ex9'
import Ex10 from './components/Ex10'

export default class App extends Component {
  render() {
    return (
      <div>
        Học class component
        {/* 
          1. props : dùng để truyền dữ liệu từ component từ cha -> con
          2. state : quản lý trạng thái dữ liệu
          3. event
        */}
        {/* <Parent></Parent> */}
        <State></State>
        <Event></Event>
        <Ex1></Ex1>
        <Ex2></Ex2>
        <Ex3></Ex3>
        <Parent_Comp></Parent_Comp>
        <Parent></Parent>
        <ListPost></ListPost>
        <Ex7></Ex7>
        <Ex9></Ex9>
        <Ex10></Ex10>
      </div>
    )
  }
}
