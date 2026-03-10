import './App.css';
import { useEffect } from 'react';
import { useState } from 'react';

 const App = () => {
  const [numDigimons, setNumDigimons] = useState();
  const [data, setData] = useState([]);
console.log (data)

const getDigimons = async () => {
    try {
      await fetch(`https://digi-api.com/api/v1/digimon?pageSize=10${numDigimons}`)
        .then((res) => res.json())
        .then((Digimons) => setData(Digimons.content));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const getData = async () => {
      try {
        await fetch(
          `https://digi-api.com/api/v1/digimon?pageSize=10=${numDigimons !== undefined ? numDigimons : null}`
        )
          .then((res) => res.json())
          .then((Digimons) => setData(Digimons.content));
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, [numDigimons]);

  return (
    <>
	

      <input
        placeholder="Digimons"
        onChange={(e) => setNumDigimons(e.target.value)}
      />
      <button onClick={() => getDigimons()}>Obtener Digimons</button>
      <div>
        {data.map((Digimons, index) => (
          <h3 key={index}>{Digimons.name}</h3>

        ))}
      </div>
	        <div>
        {data.map((Digimons, index) => (
			<img src={Digimons.image} alt={Digimons.name} />
        ))}
      </div>
    </>
  );
};

export default App;
