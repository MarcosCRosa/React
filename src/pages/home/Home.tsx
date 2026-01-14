interface HomeProps {
  titulo: string
  mensagem: string
  
}
function Home({titulo, mensagem}: HomeProps) {
  return (
    <div>
      <h1>{titulo}{mensagem}</h1>
    </div>
  )
}

export default Home