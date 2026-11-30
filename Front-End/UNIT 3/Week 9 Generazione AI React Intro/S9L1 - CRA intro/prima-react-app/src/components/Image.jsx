import { Component } from 'react';

class Image extends Component {
	render() {
		return (
			<div className='image'>
				<img src={this.props.immagine} alt={this.props.descrizione} />
				<button>Sono un button collegato alle immagini</button>
			</div>
		);
	}
}

export default Image;