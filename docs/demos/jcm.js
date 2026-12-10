const materials = [{name:'Paint rollers',stock:16},{name:'Primer cans',stock:12},{name:'Safety goggles',stock:8}]
const select = document.querySelector('#material')
const qty = document.querySelector('#qty')
const feedback = document.querySelector('#feedback')
function refresh() {
  materials.forEach((m,i) => {
    if (!select.options[i]) select.add(new Option('',i))
    select.options[i].textContent = m.name + ' · ' + m.stock + ' available'
  })
  qty.max = materials[select.value].stock
}
refresh()
select.onchange = refresh
document.querySelector('#rows').textContent = 'No requests yet.'
let count = 0
document.querySelector('#request').onsubmit = event => {
  event.preventDefault()
  const material = materials[select.value]
  const amount = qty.valueAsNumber
  if (!Number.isInteger(amount) || amount < 1 || amount > material.stock) return
  material.stock -= amount
  refresh()
  const rows = document.querySelector('#rows')
  if (!count) rows.replaceChildren()
  const row = document.createElement('div')
  row.className = 'demo-line'
  const label = 'Request ' + (++count) + ' · ' + amount + ' × ' + material.name
  const status = document.createElement('span')
  status.textContent = label + ' · Reserved'
  const issue = document.createElement('button')
  issue.textContent = 'Issue materials'
  issue.onclick = () => { status.textContent = label + ' · Issued'; issue.remove(); feedback.textContent = 'Materials issued to the project.' }
  row.append(status,issue)
  rows.prepend(row)
  feedback.textContent = 'Stock reserved for the warehouse request.'
}
