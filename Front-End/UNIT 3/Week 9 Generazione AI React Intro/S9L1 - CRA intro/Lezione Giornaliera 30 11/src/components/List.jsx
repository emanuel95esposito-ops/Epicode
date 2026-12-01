import './List.css';
import { Component } from 'react';

const first = 'Primo';
const second = 'Secondo';
const third = 'Terzo';

class List extends Component {
	render() {
		return (
			<div>
				<h2>Io sono il componente List.jsx</h2>
				<ul className='listItem'>
					<li>{first}</li>
					<li>{second}</li>
					<li>{third}</li>
					<li>{this.props.item}</li>
				</ul>
			</div>
		);
	}
}

export default List;
