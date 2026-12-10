const catalog = [
  {name:'Aged Lambanog',image:'agedlambanog.jpg',price:350},
  {name:'Bugnay Wine',image:'bugnaywine.jpg',price:420},
  {name:'Basi Sangria',image:'basisangria.jpg',price:390}
]
const quantities = catalog.map(() => 0)
const rows = document.querySelector('#rows')
const checkout = document.querySelector('#checkout')
const receipt = document.querySelector('#receipt')
const total = () => catalog.reduce((sum,item,i) => sum + item.price * quantities[i], 0)
function renderCart() {
  rows.replaceChildren()
  catalog.forEach((item,i) => {
    if (!quantities[i]) return
    const row = document.createElement('div')
    row.className = 'demo-line'
    row.append(item.name + ' × ' + quantities[i] + ' · ₱' + item.price * quantities[i])
    const remove = document.createElement('button')
    remove.textContent = 'Remove one'
    remove.onclick = () => { quantities[i]--; renderCart() }
    row.append(remove)
    rows.append(row)
  })
  rows.append(total() ? 'Total ₱' + total() : 'Your cart is empty.')
  checkout.disabled = !total()
}
catalog.forEach((item,i) => {
  const card = document.createElement('article')
  const image = document.createElement('img')
  image.src = 'images/' + item.image
  image.alt = item.name
  const name = document.createElement('h3')
  name.textContent = item.name
  const price = document.createElement('p')
  price.textContent = '₱' + item.price
  const add = document.createElement('button')
  add.textContent = 'Add to cart'
  add.onclick = () => { quantities[i]++; receipt.textContent = ''; renderCart(); document.querySelector('#feedback').textContent = item.name + ' added to your cart.' }
  card.append(image,name,price,add)
  document.querySelector('#products').append(card)
})
checkout.onclick = () => {
  receipt.textContent = 'Demo order confirmed · ₱' + total() + ' · No payment collected.'
  quantities.fill(0)
  document.querySelector('#feedback').textContent = ''
  renderCart()
}
renderCart()
