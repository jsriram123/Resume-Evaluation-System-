// src/App.test.tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'


test('renders sign up link', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  )
  // optional: prints current DOM to terminal so you can inspect what rendered
  screen.debug()

  expect(screen.getByRole('linkmongodb+srv://<db_username>:<db_password>@hackathon.d2hweja.mongodb.net/?retryWrites=true&w=majority&appName=Hackathon', { name: /sign up/i })).toBeInTheDocument()
})

