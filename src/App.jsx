import React from 'react'
import SearchBar from './components/SearchBar'
import LoginForm from './components/LoginForm'

const App = () => {
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <SearchBar />
                </div>
            </div>
            <div className="row">
                <div className="col-md-12">
                    <LoginForm />
                </div>
            </div>
        </div>
    )
}

export default App