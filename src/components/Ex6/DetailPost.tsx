import { Component } from 'react'

type Post = {
    id:number,
    title:string,
    content:string,
    author:string,
}

type PropsType = {
    post : Post,
}

export default class DetailPost extends Component<PropsType> {
  render() {
    const {id , title , content , author} = this.props.post;
    return (
      <div>
        <p>ID : {id}</p>
        <p>title : {title}</p>
        <p>content : {content}</p>
        <p>author : {author}</p>
        <hr />
      </div>
    )
  }
}
