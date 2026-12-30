import React from 'react'

const Card = (props) => {
    return (
        <div className="card">
            <img src="https://images.unsplash.com/photo-1795675231314-537f93b1348e?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
            <h1>{props.username}</h1>
            <p>Lorem ipsum dolor sit amet consectetur.</p>
            <button>View Profile</button>
        </div>
    )
}

export default Card
