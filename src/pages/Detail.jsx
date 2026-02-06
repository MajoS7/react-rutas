import { useParams, Link } from 'react-router-dom'

function Detail() {
  const { id } = useParams()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Detalle</h1>
      <p>ID buscado: <strong>{id}</strong></p>

      <Link to="/">⬅ Volver al Home</Link>
    </div>
  )
}

export default Detail
