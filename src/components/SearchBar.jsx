import React, { useState } from 'react'

const SearchBar = () => {

    const [search, setSearch] = useState("")

    const handleChange = e => {
        setSearch(e.target.value)
    }

    const handleSubmit = e => {
        e.preventDefault()
        console.log(search)
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="input-group my-5">
                <input type="search" placeholder='Search...' className="form-control" value={search} onChange={handleChange} />
                <button className='btn btn-primary btn-sm'>Search</button>
            </div>
        </form>
    )
}

export default SearchBar