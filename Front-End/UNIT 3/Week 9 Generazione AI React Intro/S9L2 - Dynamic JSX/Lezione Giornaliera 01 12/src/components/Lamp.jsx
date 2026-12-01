import { Component } from 'react';
import { Button } from 'react-bootstrap';

class Lamp extends Component {
	state = { stateOn: false };

	invertState = () => {
		this.setState((prevState) => ({ stateOn: !prevState.stateOn }));
	};

	render() {
		return (
			<div className='p-3 border rounded'>
				<p>
					Lostato attuale è{' '}
					<strong
						className={
							this.state.stateOn ? 'text-success' : 'text-danger'
						}
					>
						{this.state.stateOn ? 'ACCESO' : 'SPENTO'}
					</strong>
				</p>
				<Button variant='warning' onClick={this.invertState}>
					INTERRUTTORE
				</Button>
			</div>
		);
	}
}

export default Lamp;
