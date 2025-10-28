import React, { Component } from 'react';

export default class LifeCycleClassComponent extends Component{
    constructor(props){
        super(props)
        this.state={message:"Welcome to Credo Systemz"}
    }

    // componentWillMount(){
    //     this.state={message:"Full Stack with AI "}
    // }

    // componentDidMount(){
    //     setTimeout(()=>{
    //         this.setState({message:"Welcome to Credo Systemz - Full Stack with AI"})
    //     },5000)
    // }

    shouldComponentUpdate(){
        return false
    }

    changeContent=()=>{
        this.setState({message:"Thanks to Visit Credo Systemz"})
    }

    // componentWillUnmount

    render(){
        return(
            <>
            <div>
                <h1>Update the State Value</h1>
                <h3>{this.state.message}</h3>
                <button  type="button" onClick={this.changeContent}>Change Content</button>
            </div>
            </>
        )
    }
}