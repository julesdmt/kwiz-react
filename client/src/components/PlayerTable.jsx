// Composant qui va afficher la liste des joueurs connectées avec l'index et le pseudo du joueur
function PlayerTable({ players }) {

    return (
        <div className="PlayerTable">
            <h2 style={{ color: 'white' }}>Liste des joueurs</h2>
            <h1 style={{ color: 'white' }}>Nombre de joueurs connectés : {players.length}</h1>
            {/* Si il n'y a pas de joueurs connectés j'affiche juste un message */}
            {players.length === 0 ? (
                <p style={{ color: 'white' }}>Aucun joueur connecté</p>
            ) : (
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>index</th>
                            <th>Pseudo</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map((nom, index) => (
                            <tr key={nom}>
                                <td>{index + 1}</td>
                                <td>{nom}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default PlayerTable
