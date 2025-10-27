import { NavLink, Link } from "react-router"
export default function GebruikersPage(){
  return(
    <main>
      <section>
        informatie gebruiker: USERNAME
      </section>
      <section>
        blokken personages van personage
        <Link to="/makeverhaal" options="block p-4 text-sm font-semibold">maak Verhaal</Link>
        <NavLink to="/makepersonage" options="block p-4 text-sm font-semibold">maak personage</NavLink>
      </section>
    </main>
  )
  
}