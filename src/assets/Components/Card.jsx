import './App.css';
import { useState } from 'react';
import { InfoCard } from './assets/Components/InfoCard';


export const Card = () => {
  const [inputName, setInputName]= useState();
  const [inputImage, setInputImage]= useState();
    const [Digimons, setDigimons] = useState([]);


const createDigimons = (e) => {
    e.preventDefault();
    setDigimons([...Digimons, { name: inputName, Digimons }]);
  };

  const deleteDigimons = (name) => {
    const DigimonsFiltered = Digimons.filter((_, index) => index !== name);
    setDigimons(DigimonsFiltered);
  };

  const updateDigimons = (name) => {
    const DigimonsUpdates = Digimons.map((Digimons, index) => {
      return index === name ? { ...Digimons, name: inputName, Digimons } : Digimons;
    });

return (
    <>
      <form>
        <input
          type="text"
          placeholder="Nombre"
          onChange={(e) => setInputName(e.target.value)}
        />
        <input
          type="text"
          placeholder="imagen"
          onChange={(e) => setInputImage(e.target.value)}
        />
        <button onClick={(e) => createDigimons(e)}>Crear</button>
      </form>
      {Digimons.map((Digimons, index) => (
        <InfoCard
          Digimons={Digimons}
          index={index}
          deleteDigimons={deleteDigimons}
          updateDigimons={updateDigimons}
        />
      ))}
    </>
  );
}}