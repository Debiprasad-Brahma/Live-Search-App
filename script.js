const searchInput = document.querySelector("#searchInput")
const status = document.querySelector("#status")
const results = document.querySelector("#results")

status.textContent = `Start Searching...`
searchInput.addEventListener("input", () => {
  const inputValue = searchInput.value
  if (inputValue === "") {
    status.textContent = `Start Searching...`
  } else {
    status.textContent = `You are searching for: ${inputValue}`
  }
})
