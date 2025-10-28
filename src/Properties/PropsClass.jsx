import React from "react";

class PropsClass extends React.Component {
    render() {
        return (
            <>
                <p>this is PropsClass: {this.props.name}</p></>
        )
    }
}
export default PropsClass