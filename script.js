const searchInput = document.querySelector("#searchInput")
const status = document.querySelector("#status")
const results = document.querySelector("#results")

searchInput.addEventListener("input", () => {
  const inputValue = searchInput.value
  console.log(inputValue)
})
