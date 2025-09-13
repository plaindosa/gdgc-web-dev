import './App.css';
import {useState} from "react";
import Login from './components/Login';
import NavBar from './components/NavBar';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';

function App() {
  const [role,setRole]=useState('');
  return (
    <div>
      {!role && <Login SelectedRole={setRole}/>}
      {role==='Recruiter'&&<JobForm/>}
      {role==='Job Seeker'&&<JobList/>}
    </div>
  );
}

export default App;
