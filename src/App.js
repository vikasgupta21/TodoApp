import "./styles.css";
import { Component } from "react";
import { List } from "./List";
import { Form } from "./Form";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [
        { text: "Do the laundry" },
        { text: "Iron the clothes" },
        { text: "Go for a walk" }
      ]
    };
  }
  // handleAdd = (todo) => {
  //   // complete the function to add a new Todo to the list
  //   const{todos} = this.state;
  //   todos.push({text:todo});
  //   this.setState({
  //     todos:todos
  //   })
  // };

  handleAdd = (todo) => {
  this.setState({
    todos: [...this.state.todos, { text: todo }]  // new array with old + new
  });
};

  // handleRemove = (text) => {
  //   // complete the function to remove the Todo from the list
  //    const{todos} = this.state;
  //    todos = todos.filter((item)=>item.text!==text)
  //    this.setState({
  //     todos:todos
  //    })

  // };


  handleRemove = (text) => {
  this.setState({
    todos: this.state.todos.filter((item) => item.text !== text)
  });
};

  render() {
    return (
      <div className="App">
        <span>Todo</span>
       
        <Form handleAdd ={this.handleAdd}/>
        <List  todos ={this.state.todos} handleRemove ={this.handleRemove}/>
      </div>
    );
  }
}
