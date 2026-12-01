import { Component } from 'react';
import { Button } from 'react-bootstrap';

class Counter extends Component {
	state = { count: 0 };

	increment = () => {
		this.setState((prevCount) => ({ count: prevCount.count + 1 }));
	};

	reset = () => {
		this.setState({ count: 0 });
	};

	render() {
		return (
			<div className='p-3 border rounded'>
				<h3>Contatore: {this.state.count}</h3>
				<Button className='me-2' onClick={this.increment}>
					Aumenta
				</Button>
				<Button className='me-2' onClick={this.reset}>
					Azzera
				</Button>
			</div>
		);
	}
}

export default Counter;
