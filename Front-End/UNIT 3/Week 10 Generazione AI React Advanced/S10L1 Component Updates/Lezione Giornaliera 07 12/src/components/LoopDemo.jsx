import { Component } from 'react';

/* Sono impostati due counter che ricevono la stessa prop: il primo gestirà correttamente componentDidUpdate, il secondo lo gestirà senza condizione, simulando un loop */

const stopComponent = 40;

class LoopCounter extends Component {
	state = {
		counter: 0,
		stopped: false,
	};

	componentDidUpdate() {
		if (this.state.stopped) return;
		if (this.state.counter >= stopComponent) {
			this.setState({ stopped: true });
			return;
		}

		// Questo setState senza condizione manderà il componente in loop (sarà fermato a 40 da this.state.stopped)
		this.setState({ counter: this.state.counter + 1 });
	}

	render() {
		return (
			<div className='counter-box'>
				<div>
					Versione SENZA condizione con componentDidMount errato
				</div>
				<div className='counter-number counter-danger'>
					{this.state.counter}
				</div>
				<div
					className={`status-line ${this.state.stopped ? 'status-danger' : ''}`}
				>
					{this.state.stopped
						? `Loop rilevato - fermato per sicurezza a ${this.state.counter} cicli!`
						: 'In esecuzione'}
				</div>
			</div>
		);
	}
}

class CorrectCounter extends Component {
	state = {
		counter: 0,
	};

	componentDidUpdate(prevProps) {
		if (prevProps.title !== this.props.title) {
			this.setState({ counter: this.state.counter + 1 });
		}
	}

	render() {
		return (
			<div className='counter-box'>
				<div>
					Versione CON condizione con componentDidMount corretto
				</div>
				<div className='counter-number counter-ok'>
					{this.state.counter}
				</div>
				<div className='status-line status-ok'>
					Si incrementa SOLO quando cambia il title ricevuto dal
					genitore
				</div>
			</div>
		);
	}
}

class LoopDemo extends Component {
	state = {
		title: 'Primo titolo',
		showLoop: false,
	};

	toggleTitle = () => {
		this.setState((prevProps) => ({
			title:
				prevProps.title === 'Primo titolo'
					? 'Secondo titolo'
					: 'Primo titolo',
		}));
	};

	toggleLoop = () => {
		this.setState((prevProps) => ({ showLoop: !prevProps.showLoop }));
	};

	render() {
		const { title, showLoop } = this.state;

		return (
			<div>
				<div className='control-row'>
					<button onClick={this.toggleTitle}>
						Cambia la prop title (valore attuale: "{title}")
					</button>
					<button
						className={showLoop ? 'danger-btn' : ''}
						onClick={this.toggleLoop}
					>
						{showLoop
							? 'Nascondi component errato'
							: 'Mostra component errato'}
					</button>

					<div className='split'>
						<div className='col'>
							<CorrectCounter title={title} />
						</div>
						{showLoop && (
							<div className='col'>
								<LoopCounter title={title} />
							</div>
						)}
					</div>
				</div>
			</div>
		);
	}
}

export default LoopDemo;
