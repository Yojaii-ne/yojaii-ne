const rows = document.querySelector('#rows')
const stages = ['Submitted', 'In review', 'Resolved']
let nextId = 101
function addCase(category, location, stage) {
  const number = nextId++
  const row = document.createElement('div')
  row.className = 'demo-line'
  const summary = document.createElement('span')
  const button = document.createElement('button')
  function render() {
    summary.textContent = 'BC-' + number + ' · ' + category + ' · ' + location + ' · ' + stages[stage]
    button.textContent = ['Begin staff review', 'Mark resolved', 'Resolved'][stage]
    button.disabled = stage === 2
  }
  button.onclick = () => { stage++; render() }
  render()
  row.append(summary, button)
  rows.prepend(row)
}
addCase('Waste collection', 'Community park', 1)
document.querySelector('#file').onsubmit = event => {
  event.preventDefault()
  addCase(document.querySelector('#category').value, document.querySelector('#location').value, 0)
  document.querySelector('#feedback').textContent = 'Complaint filed. Follow its progress in the tracker.'
}
