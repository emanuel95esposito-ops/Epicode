const now = new Date().getFullYear();

const Title = ({ name, company = '' }) => {
	return (
		<div>
			<h1>Prima applicazione React</h1>
			<h2>
				La prima applicazione con componenti misti class e functional
			</h2>
			<h4>L'applicazione è stata creata nel {now}</h4>
			<p>
				Sono stata creata dal corso {name} organizzato da {company}
			</p>
		</div>
	);
};

export default Title;
