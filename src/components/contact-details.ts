// The e-mail and phone number are stored in pieces and only put together in the browser,
// after a click. They never appear whole in the HTML, so simple scraping bots miss them.
const mailParts = ["juniortchayep", "outlook.com"]
const phoneParts = ["+32", "488", "93", "38", "09"]

export const getEmail = () => mailParts.join("@")
export const getPhone = () => phoneParts.join(" ")
export const getPhoneHref = () => `tel:${phoneParts.join("")}`

export const GITHUB_URL = "https://github.com/ChristanTchayep"
export const LINKEDIN_URL = "https://www.linkedin.com/in/christan-tchayep/"
