const searchInput = document.querySelector("#searchInput")
const status = document.querySelector("#status")
const results = document.querySelector("#results")

status.textContent = `Start Searching...`

async function getUsers(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error("Something went Wrong")
  }

  const users = await response.json()
  return users
}

let timerId
searchInput.addEventListener("input", () => {
  clearTimeout(timerId)

  const inputValue = searchInput.value.trim()
  if (inputValue === "") {
    status.textContent = `Start Searching...`
    return
  }

  timerId = setTimeout(async () => {
    const encodedQuery = encodeURIComponent(inputValue)
    const url = `https://api.github.com/search/users?q=${encodedQuery}`

    try {
      status.textContent = "Searching..."

      const users = await getUsers(url)
      const userItems = users.items
      results.textContent = ""

      if (userItems.length === 0) {
        status.textContent = "No users found"
      } else {
        if (userItems.length === 1) {
          status.textContent = `${userItems.length} user found: `
        } else {
          status.textContent = `${userItems.length} users found: `
        }
        userItems.forEach((user) => {
          const resultDiv = document.createElement("div")
          const resultLogin = document.createElement("span")

          resultLogin.textContent = user.login
          resultDiv.appendChild(resultLogin)
          results.appendChild(resultDiv)
        })
      }
    } catch (error) {
      status.textContent = "Something went wrong. Please try again."
      console.log(error.message)
    }

    // console.log(inputValue)
  }, 1000)
})
