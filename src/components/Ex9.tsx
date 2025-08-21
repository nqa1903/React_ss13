import { Component } from "react";

type InitialState = {
  message: string;
};

export default class UpdateState extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      message: "Rikkei Education",
    };
  }

  // Hàm xử lý sự kiện click
  handleChange = () => {
    this.setState({
      message: "RikkeiSoft",
    });
  };

  render() {
    return (
      <div >
        Bài 9 :
        <p>Tên công ty :{this.state.message}</p>
        <button onClick={this.handleChange}>Change</button>
      </div>
    );
  }
}
