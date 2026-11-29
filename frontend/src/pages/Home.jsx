import logo from '../assets/logo.svg'

export default function Home({ user }) {
  return (
    <div className="home">
      <img src={logo} alt="Vlog IT" className="home-logo" />
      <div className="banner">
        {user
          ? 'Ai intrat în cont! Hatz cu vlog'
          : 'Bine ai venit la platforma de vloguri a departamentului de IT!'}
      </div>
    </div>
  )
}