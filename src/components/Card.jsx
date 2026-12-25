import React from 'react'

const Card = (props) => {
    const { temperature, conditions } = props.data;

    return (
        <div>
            <p style={{ color: temperature > 20 ? "red" : "blue" }}>
                {temperature}
            </p>

            <p>{conditions}</p>
        </div>
    )
}

export default Card;