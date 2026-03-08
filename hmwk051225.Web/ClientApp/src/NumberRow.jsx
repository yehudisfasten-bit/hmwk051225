import React from 'react';

class NumberRow extends React.Component {
    handleClick = () => {
        this.props.onSelect(this.props.obj)
    }
    render() {
        return (
            <>
                {(this.props.selected && this.props.locked) && <tr>
                    <td>{this.props.obj.number}</td>
                    <td><button className="btn btn-danger" disabled onClick={this.handleClick}>Remove from Selected</button></td>
                </tr>}
                {(this.props.selected && !this.props.locked) && <tr>
                    <td>{this.props.obj.number}</td>
                    <td><button className="btn btn-danger" onClick={this.handleClick}>Remove from Selected</button></td>
                </tr>}
                {!this.props.selected &&
                    <tr>
                        <td>{this.props.obj.number}</td>
                        <td><button className="btn btn-primary" onClick={this.handleClick}>Add to Selected</button></td>
                    </tr>}
            </>
        )
    }
}
export default NumberRow