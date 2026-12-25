// The page knows one address. Behind it there can be one big server or fifty small ones.
export async function takeCoupon(user) {
  const answer = await fetch(`/api/coupons/${user}`, { method: 'POST' }).catch(() => ({ status: 503 })) // no server answers
  if (answer.status === 201) return 'The coupon is yours.'
  if (answer.status === 409) return 'You already used this coupon.'
  return 'Please try again in a minute.'
}
