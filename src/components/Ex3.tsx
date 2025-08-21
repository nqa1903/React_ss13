import { Component } from 'react'

type Person = {
  id: number
  name: string
  age: number
}

type InitialState = {
  persons: Person[]
}

export default class Ex3 extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props)
    this.state = {
      persons: [
        { id: 1, name: 'anh', age: 30 },
        { id: 2, name: 'qanh', age: 20 },
        { id: 3, name: 'quanh', age: 10 },
      ],
    }
  }

  render() {
    return (
      <div>
        <h3>Bài 3 :</h3>
        <table border={1}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {this.state.persons.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}
