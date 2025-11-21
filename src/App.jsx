import React from 'react';
import PlayersList from './components/players.jsx';
import TitleContent from './components/titlle.jsx';
import FooterContent from './components/footer.jsx';
import "./App.css";

const players_data = [
  {
    id: 1,
    name: "Lionel Messi",
    team: "Inter Miami",
    nationality: "Argentinian",
    jerseyNumber: 10,
    age: 36,
    imageUrl: "https://i.pinimg.com/736x/00/cc/5a/00cc5a3dddab2ff36b5516c516d5f549.jpg"
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portuguese",
    jerseyNumber: 7,
    age: 38,
    imageUrl: "https://i.pinimg.com/736x/ec/43/87/ec4387de7f93e51dfd4a2e5b899f7079.jpg"
  },
  {
    id: 3,
    name: "Kylian Mbappé",
    team: "Paris Saint-Germain",
    nationality: "French",
    jerseyNumber: 7,
    age: 24,
    imageUrl: "https://i.pinimg.com/736x/8f/ea/4d/8fea4dc68ee57531e491431921b9a287.jpg"
  },
  {
    id: 4,
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norwegian",
    jerseyNumber: 9,
    age: 23,
    imageUrl: "https://i.pinimg.com/736x/ea/ac/c1/eaacc1a248f145ce5225c5489b96e125.jpg"
  },
  {
    id: 5,
    name: "Kevin De Bruyne",
    team: "Manchester City",
    nationality: "Belgian",
    jerseyNumber: 17,
    age: 32,
    imageUrl: "https://i.pinimg.com/736x/89/ac/72/89ac72b58ee34c9bbd82a6b8ba48df0f.jpg"
  },
  {
    id: 6,
    name: "Neymar Jr",
    team: "Al Hilal",
    nationality: "Brazilian",
    jerseyNumber: 10,
    age: 31,
    imageUrl: "https://i.pinimg.com/736x/b7/0a/dd/b70add7a982ad57e4c5ade8361483d69.jpg"
  }
];

function App() {

  return (
    <>
      <div className="title-section">
        <TitleContent />
      </div>
      <div className="App">
        {players_data.map(function (player) {
          console.log(player);
          return <PlayersList key={player.id} playersData={player} />
        
        }
        )}
      </div>
      <div className="footer-section">
       
        <FooterContent />
      </div>
    </>
    
  );
}

export default App;