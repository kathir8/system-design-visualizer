async function showTrip(name) {
  const box = document.querySelector('#trip')
  const response = await fetch(`/api/trips/${encodeURIComponent(name)}`)
  if (!response.ok) {
    box.textContent = 'We could not find this trip.'
    return
  }

  const trip = await response.json()
  // Each trip can have other details, so show everything that came.
  const lines = Object.entries(trip).map(([key, value]) => `${key}: ${value}`)
  box.textContent = lines.join(', ')
}

showTrip('Esha')
