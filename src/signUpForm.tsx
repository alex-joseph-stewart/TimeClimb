import React,{useState} from "react";


function SignUpForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div>
            Welcome to TimeClimb!
        </div>
    )
}

export default SignUpForm;