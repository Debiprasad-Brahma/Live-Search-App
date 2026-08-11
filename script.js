const searchInput = document.querySelector("#searchInput")
const status = document.querySelector("#status")
const results = document.querySelector("#results")

status.textContent = `Start Searching...`

let timerId
searchInput.addEventListener("input", () => {
  clearTimeout(timerId)
  const inputValue = searchInput.value
  timerId = setTimeout(() => {
    if (inputValue === "") {
      status.textContent = `Start Searching...`
    } else {
      status.textContent = `You are searching for: ${inputValue}`
    }
    console.log(inputValue)
  }, 1000)
})
