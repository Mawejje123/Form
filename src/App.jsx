import React from 'react'
import './App.css'

function App() {
   function signUp(formData) {
    const email = formData.get("email")
    const password = formData.get("password")

    console.log(email, password)
  }

return (
    <section>
      <h1>Signup Form</h1>

      <form action={signUp}>
        <label htmlFor="email">Email:</label>
        <input id="email" name="email" type="email" placeholder="joe@schmoe.com" />

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          name="password"
          type="password"
          defaultValue="password123" />

        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" defaultValue="This is your description"></textarea>

        <fieldset>
          <legend>Employment Status</legend>

          <label>
            <input type="radio" name="employmentStatus" value="full-time" defaultValue={true} />
            Full time
          </label>

          <label>
            <input type="radio" name="employmentStatus" value="part-time" />
            Part time
          </label>

          <label>
            <input type="radio" name="employmentStatus" value="yet-to-be" />
            Yet to be
          </label>
        </fieldset>

        <fieldset>
          <label>
            <input type="checkbox" value="Kosher" />Kosher
          </label>

          <label>
            <input type="checkbox" value="Vegan" />Vegan
          </label>

          <label>
            <input type="checkbox" value="Gluton-free" defaultChecked={true} />Gluton-free
          </label>
        </fieldset>

        <button>Sign Up</button>
      </form>
    </section>
  )
}

export default App