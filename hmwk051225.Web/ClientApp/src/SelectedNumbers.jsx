import React from 'react';

class SelectedNumbers extends React.Component {
    handleClick = () => {
        this.props.onLockClick(this.props.obj)
    }
    render() {
        return (
            <>
                {this.props.locked && <li className="list-group-item">
                    <span>{this.props.obj.number}</span>
                    <button className="ms-5 btn btn-primary" onClick={this.handleClick}>UnLock</button>
                </li>}
                {!this.props.locked && <li className="list-group-item">
                    <span>{this.props.obj.number}</span>
                    <button className="ms-5 btn btn-primary" onClick={this.handleClick}>Lock</button>
                </li>}
            
            </>
        )
    }
}
export default SelectedNumbers