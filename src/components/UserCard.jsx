import React from 'react'

const UserCard = React.memo(({user,onSelect}) => {
  return (
   <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        borderRadius: "6px"
      }}
    >
      <h4>{user.name}</h4>
      <p>{user.email}</p>

      <button onClick={() => onSelect(user.name)}className="btn btn-outline btn-primary">
        Select User
      </button>
    </div>
  )
});

export default UserCard;