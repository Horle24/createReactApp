function PlayersList({ playersData }) {
    return (
        <>


            <div className="players-card">



                
                    <h2 className="player-name">
                        {playersData.name}
                    </h2>
                

                    <div className="img-wrapper">
                        <img src={playersData.imageUrl} alt={playersData.name} />
                    </div>

                <div className="player-info">

                    <h3 className="player-team">Team: {playersData.team}</h3>

                    <h3>Nationality: {playersData.nationality}</h3>

                    <h3 className="player-shirt">JerseyNumber: {playersData.jerseyNumber}</h3>

                    <h3 className="player-age">Age: {playersData.age}</h3>




                </div>
            </div>



        </>

    )
};

export default PlayersList;