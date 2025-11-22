 import React, {Component} from 'react'
import KeyPad from '../component/KeyPad'
import Display from '../component/Display'
class Calculator extends Component {
    constructor(props){
        super(props)
        this.state={
            inp:"",
            out:""
        }
        //method binding
        this.calc=this.calc.bind(this)
    }

//to handle calculations
calc(val){

    switch(val){
        case "CE":
            this.setState({
                inp:"",
                out:""
            })
            break;
        case "BS":
            //deleting the last value
            let x= this.state.inp.substring(0,this.state.inp.length-1)
            this.setState({
                inp:x
            })  
            break;
         case "=":
            //calculation
            let res=eval(this.state.inp)//here eval is used to evaluate the expression builtin in javascript function
            //console.log(`result=`,res)
            this.setState({
                out:Number(res).toFixed(4)
            })
            break;
        case "Sqrt":
            let res1=Math.sqrt(this.state.inp)
            this.setState({
                out:Number(res1).toFixed(4)
            })    
            break;
        case "Cbrt":
            let res2=Math.cbrt(this.state.inp)
            this.setState({
                out:Number(res2).toFixed(4)
            })    
            break;
        case "Exp":
            let res3=Math.exp(this.state.inp)
            this.setState({
                out:Number(res3).toFixed(4)
            })    
            break;
        case "1/x":
            if(this.state.inp!=="0" && this.state.inp!==""){
            let res4=1/this.state.inp
            this.setState({
                out:Number(res4).toFixed(4)
            });
            } else{
                this.setState({
                    out:"Error"
                });
            }
            break;
         
        default:
            //assigning value of the button to state
            this.setState({
                inp:this.state.inp+val//if we are assigning numeric value then we are adding it to the inp state if CE,BS or some operation then case 
            })
            break;
    }
}
    render(){
        return(
            <div className="calc-container">
              <Display inp={this.state.inp} out={this.state.out}/>
              <KeyPad calc={this.calc} />
            </div>
        )
    }
}
export default Calculator