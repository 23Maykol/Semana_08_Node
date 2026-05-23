export default function Public() {
    return (
        <div className="page">
            <div className="dashboard">
                <div className="dash-header">
                    <h1 className="dash-greeting">Página Pública 🌐</h1>
                    <p className="dash-sub">// acceso libre, sin autenticación requerida</p>
                </div>
                <div className="alert alert-info">
                    Esta página es accesible por cualquier visitante, autenticado o no.
                </div>
            </div>
        </div>
    );
}