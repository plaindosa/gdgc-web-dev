function Login({SelectedRole}){
    return(
        <div>
            <h2>Select your role</h2>
            <button onClick={()=>{SelectedRole('Recruiter');}}>Recruiter</button>
            <button onClick={()=>{SelectedRole('Job Seeker');}}>Job Seeker</button>     
        </div>
    );
}

export default Login;