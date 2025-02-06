import React, { Component} from 'react'

class Display extends Component {
    constructor(props){
        super(props)
    }
    render(){
        return(
            <div className="display">
            <p className='inp'>{this.props.inp===""? 0: this.props.inp}</p>
            <p className='out'>{this.props.out===""? 0: this.props.out}</p>
            </div>
        )
    }
}
export default Display