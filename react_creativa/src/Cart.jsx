import React from 'react'

function Cart({ allData }) {
    return (
        <div>
            {
                allData.map((item) => {
                    return item.id > 2 ? (
                        <div>
                            <h2>Name: {item.firstName} {item.lastName}</h2>
                            <h3>Color: {item.color}</h3>
                            <h4>ID: {item.id}</h4>
                        </div>
                    ) : item.id === 1 ? (
                        <div>
                            <h2>This is first item</h2>
                        </div>
                    ) : (
                        <div>
                            <h2>This is second item</h2>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Cart