import { Routes, Route } from 'react-router';
import CustomNavbar from './components/fixedComponents/CustomNavbar';
import JobSearch from './components/JobSearch';
import CompanyJobs from './components/CompanyJobs';
import Favourites from './components/Favourites';
import NotFound from './components/NotFound';

function App() {
	return (
		<>
			<CustomNavbar />
			<Routes>
				<Route path='/' element={<JobSearch />} />
				<Route path='/company/:companyName' element={<CompanyJobs />} />
				<Route path='/favourites' element={<Favourites />} />
				<Route path='*' element={<NotFound />} />
			</Routes>
		</>
	);
}

export default App;
