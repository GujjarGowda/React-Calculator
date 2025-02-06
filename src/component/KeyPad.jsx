import React, { Component} from 'react'
import Button from './Button'
class KeyPad extends Component {
    constructor(props){
        super(props)
        this.state={
            keys:["%","/","CE","BS","Sqrt","Cbrt","Exp","1/x","7","8","9","*","4","5","6","-","1","2","3","+","00","0",".","="]
        }
    }
    render(){
        return(
            <div className="key-pad">
                {
                    this.state.keys.map((val,index)=>{//always arrow function to pass the props if it is array or object
                    return (
                        <Button key={index} title={val} class="btn" btnVal={this.props.calc} />//here we are receiving the method calc sent from the calculator in btnVal
                    )
                })
            }
            </div>
        )
    }
}
export default KeyPad