import { Component } from 'react';

interface ClassComponentProps {
	subTitle: string;
	btnLabel?: string;
}

interface ClassComponentState {
	count: number;
}

class ClassComponent extends Component<
	ClassComponentProps,
	ClassComponentState
> {
	state: ClassComponentState = {
		count: 0,
	};

	render() {
		return (
			<div className='mb-4'>
				<h2>Sono un Class Component</h2>
				<h3>{this.props.subTitle.toUpperCase()}</h3>
				<p>Il valore di count è: {this.state.count}</p>
				<button
					onClick={() =>
						this.setState((prevState) => ({
							count: prevState.count + 1,
						}))
					}
				>
					{this.props.btnLabel ?? 'click'}
				</button>
			</div>
		);
	}
}

export default ClassComponent;
