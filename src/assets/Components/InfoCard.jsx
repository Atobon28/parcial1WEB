

export const InfoCard = (Digimons, onEdit, onDelete, index, image, name) => {

    return (
        <div key= {Digimons}>
        <h2>{Digimons.name}</h2>
		<img src={Digimons.image} alt={Digimons.name} />
        <button onclick = {() => onEdit (index)}>Editar</button>
        <button onclick = {() => onDelete (index.Id)}>Eliminar</button>


        </div>
    )
}