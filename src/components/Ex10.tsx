import { Component, type ChangeEvent } from "react";

type InitialState = {
  inputValue: string;
};

export default class Input extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      inputValue: "", 
    };
  }

  handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      inputValue: event.target.value,
    });
  };

  render() {
    return (
      <div>
        Bài 10 :
        <input
          type="text"
          value={this.state.inputValue}
          onChange={this.handleChange} 
        />
        <p>Dữ liệu : {this.state.inputValue}</p>
      </div>
    );
  }
}
