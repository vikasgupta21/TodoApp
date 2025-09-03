import { Component } from "react";
import { Todo } from "./Todo";

export class List extends Component {
  render() {
    const{todos ,handleRemove} = this.props;
    console.log(todos);
    return (
      <div className="list">
       
        {todos.map((item ,index)=>(
          <Todo todo ={item}
                key ={index}
                handleRemove={handleRemove}
          />
          
        ))}
      </div>
    );
  }
}
