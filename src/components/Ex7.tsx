import { Component } from 'react'

type InitialState = {
    theme : "light" | "dark";
    language: "english" | "vietnamese";
}

export default class Ex7 extends Component<{},InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            theme : "light",
            language : "english"
        }
    }
    toggleTheme = () => {
        this.setState((e) => ({
            theme : e.theme === "light" ? "dark" : "light",
            language : e.language === "english" ? "vietnamese" : "english",
        }))
    }
  render() {
    const {theme , language} = this.state;

    const style = {
        backgroundColor: theme === "light" ? "#fff" : "#000",
        color: theme === "light" ? "#000" : "#fff",
    }
    return (
      <div style={style}>
        Bài 7 : 
         {theme === "light" && language === "english" && (
          <>
          <p>Nền : Sáng</p>
          <p>Ngôn ngữ : Tiếng Anh</p>
          </>
        )}
         {theme === "dark" && language === "vietnamese" && (
          <>
            <p>Nền : Tối</p>
            <p>Ngôn ngữ : Tiếng Việt</p>
          </>
        )}
        <button onClick={this.toggleTheme}>
          Đổi theme & language
        </button>
      </div>
    )
  }
}
