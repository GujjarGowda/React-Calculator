import  React ,{Component } from 'react'
class Button extends Component {
    constructor(props){
        super(props)
    }
    //method call using callback
    // onclick={()=>this.props.btnVal(this.props.title)} we can use below or this method for onclicj
    render(){
        return(
            <button className={this.props.class} onClick={this.props.btnVal.bind(this,this.props.title)}>{this.props.title}</button>//between the button title means display the button value
        )//here we are reciving the  method from btnVal from keypad and we are binding it to onclick and we are passing the value that is title here   
    }
}
export default Button