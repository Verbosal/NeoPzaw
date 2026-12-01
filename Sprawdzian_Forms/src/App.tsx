import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import React, { useState } from 'react'

const ticketTypes = ["Standard", "Student", "VIP", "Premium", "Speaker"]
type ticketType = typeof ticketTypes

interface guest {
    id : number
    name : string,
    email : string,
    phone : string,
    ticketType : string
}

const initialGuests : guest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "Standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "Vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "Student",
  },
];

let currentId = 3

function RegistrationForm({guests, setGuests} : {guests : guest[], setGuests : any}) {
  const [form, setForm] = useState({
      name: "",
      email: "",
      phone: "",
      ticketType: "",
  })
  const [error, setError] = useState(null as string | null)


  function performChecks() {
      if (form.name.length == 0) {
        return ("Podaj poprawne imię i nazwisko.")
      }

       if (form.name.length < 3) {
          return ("Za mało znaków na imieniu/nazwisku (minimum 3)")
      }

      let words = form.name.split(" ")

      if (words.length == 2 && words[0].charAt(0) < "a" && words[1].charAt(0) < "a") {
          return ("Pierwsza litera imienia i nazwiska powinny być wielką literą")
      }

      let phone = form.phone.replaceAll(" ", "")

      // if (phone.length != 9 || (phone.length == 12 && !phone.startsWith("+"))) {
      //   setError("Telefon musi być właściwy!")
      // }

      return null
  }

  function submit(event : React.SubmitEvent) {
    event.preventDefault()

    let error = performChecks()

    if (error === null) {
      currentId += 1
      setGuests([...guests, {
          id : currentId,
          name : form.name,
          phone : form.phone,
          email : form.email,
          ticketType : form.ticketType
      }])

      setError(null)
    } else {
      setError(error)
    }
  }

  function update(event : React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
      const element = event.target

      setForm(previousForm => {
          return {
              ...previousForm,
              [element.id]: element.value
          }
      })

      setError(performChecks())
  }

  return <form onSubmit={submit}>
      <div className="mb-3">
        <label className="form-label">
          Imię i nazwisko
        </label>

        <input
          type="text"
          className="form-control is-invalid"
          placeholder="Jan Kowalski"
          onChange={update}
          id="name"
        />
      </div>

            <div className="mb-3">
        <label className="form-label">
          Email
        </label>

        <input
          type="email"
          className="form-control is-invalid"
          placeholder="jan@kowalski.com"
          onChange={update}
          id="email"
        />

</div>
      <div className="mb-3">
        <label className="form-label">
          Numer telefonu
        </label>

        <input
          type="tel"
          className="form-control is-invalid"
          placeholder="+48 123 456 789"
          onChange={update}
          id="phone"
        />
        {error !== null && <div className="invalid-feedback">{error}</div>}
        </div>

      <div className="mb-3">
                <label className="form-label">
          Rodzaj biletu
        </label><br/>

        <select onChange={update} id="ticketType">
          {ticketTypes.map(type=><option key={type}>{type}</option>)}
        </select>
{error !== null && <div className="invalid-feedback">{error}</div>}
        </div>

    <button
      type="submit"
      className="btn btn-primary w-100">
      Dodaj uczestnika
    </button>

  </form>
}

function GuestItem({guest, guests, setGuests} : {guest : guest, guests : guest[], setGuests : any}) {
  return <article key={guest.id} className="list-group-item px-0 py-3">

            <div className="d-flex align-items-center gap-3">

              <div className="guest-avatar">
                {guest.name.split(" ").map(word => word.charAt(0))}
              </div>

              <div className="flex-grow-1">
                <div className="fw-semibold">
                  {guest.name}
                </div>
                <div className="small text-secondary">
                  {guest.email}
                </div>
                <div className="small text-secondary">
                  {guest.phone}
                </div>
              </div>

              <div className="text-end">
                <span className="badge bg-primary">
                  {guest.ticketType}
                </span>
                <div className="mt-2">
                  <button 
                    className="btn btn-sm btn-outline-danger"
                    type="button"
                    onClick={()=>setGuests(guests.filter(filterGuest => guest.id != filterGuest.id))}
                  >
                    Usuń
                  </button>
                </div>
              </div>

            </div>

          </article>
}

function App() {
  const [guests, setGuests] = useState(initialGuests)

  const [filter, setFilter] = useState({
    name : "",
    ticketType : null as null | string
  })

  const filterResults = guests.filter(guest => (
    filter.name.length > 0 ? guest.name.match(filter.name) : true
    && filter.ticketType ? guest.ticketType == filter.ticketType : true
  ))

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10 - guests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <RegistrationForm guests={guests} setGuests={setGuests}/>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {filterResults.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                    onChange={(event)=>setFilter({name : event.target.value, ticketType : filter.ticketType})}
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select" onChange={(event)=>setFilter({name : filter.name, ticketType : event.target.value == "Wszystkie bilety" ? null : event.target.value})}>
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div>


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {filterResults.map(guest=><GuestItem guests={guests} setGuests={setGuests} key={guest.id} guest={guest}/>)}
              </div>


              {/* <!-- EMPTY STATE --> */}
              {filterResults.length == 0 &&
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>}

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
