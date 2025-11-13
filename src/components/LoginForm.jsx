import React, { useState } from 'react'

const LoginForm = () => {

    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    })

    const handleChange = e => {
        const { id, value } = e.target
        setCredentials((prev) => {
            return {
                ...prev,
                [id]: value 
            }
        })
    }

    const handleSubmit = e => {
        e.preventDefault()
        console.log(credentials)
    }

    return (
        <form className="w-50 mx-auto my-5" onSubmit={handleSubmit}>
            <div className="form-group mb-3">
                <label htmlFor="username" className="form-label">Username:</label>
                <input type="email" id="username" className="form-control" placeholder='user@domain.com'
                value={credentials.username} onChange={handleChange} />
            </div>
            <div className="form-group mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" id="password" className="form-control" placeholder='********'
                value={credentials.password} onChange={handleChange} />
            </div>
            <button className="btn btn-primary btn-sm py-2 w-100">Login</button>
        </form>
    )
}

export default LoginForm