import React from 'react'

const Card = (props) => {
    const { temperature, conditions } = props.data;
    return (
        <div>
            <p>{temperature > 20 && <span style={{ color: "red" }}>{temperature} {conditions}</span>} {temperature < 20 && <span style={{ color: "blue" }}>{temperature} {conditions}</span>}</p>
        </div>
    )
}

export default Card
