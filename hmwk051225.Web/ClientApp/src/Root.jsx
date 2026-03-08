import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import NumberRow from "./NumberRow";
import SelectedNumbers from "./SelectedNumbers";
class Root extends React.Component {
    state = {
        objects: [],
        selectedNumbers: [],
        lockedNumbers: []
    }
    onAddClick = () => {
        const newNumber = Math.floor(Math.random() * 100) + 1;
        this.setState({ objects: [...this.state.objects, { number: newNumber, id: uuidv4() }] })
    }
    onSelectClick = (e) => {
        const { selectedNumbers } = this.state;

        if (selectedNumbers.includes(e.id)) {
            this.setState({ selectedNumbers: selectedNumbers.filter(id => e.id !== id) });
        }
        else {
            this.setState({ selectedNumbers: [...selectedNumbers, e.id] });
        }
    }
        onLockClick = (e) => {
            const { lockedNumbers } = this.state;

            if (lockedNumbers.includes(e.id)) {
                this.setState({ lockedNumbers: lockedNumbers.filter(id => e.id !== id) });
            }
            else {
                this.setState({ lockedNumbers: [...lockedNumbers, e.id] });
            }

    }
    render() {
        return (
            <div id="root">
                <div className="container" style={{ marginTop: '60px' }}>
                    <div className="row">
                        <div className="col-md-12">
                            <button onClick={this.onAddClick} className="btn btn-success btn-lg w-100">Add</button>
                        </div>
                    </div>
                    <table className="table table-hover table-striped table-bordered">
                        <thead>
                            <tr>
                                <th style={{ width: "25%" }}>Number</th>
                                <th>Add/Remove</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.objects.map((obj) => (<NumberRow
                                obj={obj}
                                key={obj.id}
                                selected={this.state.selectedNumbers.some(id => id === obj.id)}
                                locked={this.state.lockedNumbers.some(id => id === obj.id)}
                                onSelect={this.onSelectClick}
                            />))}
                        </tbody>
                    </table>
                    {Boolean(this.state.selectedNumbers.length) && <div className="col-md-6 col-md-offset-3">
                        <h3>Selected Numbers</h3>
                        <ul className="list-group">
                            {this.state.selectedNumbers.map((id) => (<SelectedNumbers
                                obj={this.state.objects.find(obj => obj.id === id)}
                                onLockClick={this.onLockClick}
                                locked={this.state.lockedNumbers.some(l => l === id)}
                                key={uuidv4()} />))}
                        </ul>
                    </div>}
                </div>
            </div>
        )
    }
}

export default Root