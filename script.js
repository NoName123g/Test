/* Задача 1
const formatName = function(name) {
    name = name.trim().toLowerCase().replace(/[A-Za-z]/, char => char.toUpperCase());
    return name
}


console.log(formatName("   aRtEm   "))
*/



/* Задача 2
const maskCard = function(cardNumber) {
    return "*".repeat(cardNumber.length - 4) + cardNumber.slice(-4)
}

console.log(maskCard("1234567812345678"))
*/



/* Задача 3
const createSlug = function(title) {
    title = title.trim().toLowerCase().replaceAll(" ", "-")
    return title
}

console.log(createSlug("JavaScript Methods"))
*/



/* Задача 4
const getDomain = function(email) {
    const index = email.indexOf("@")
    return email.slice(index + 1)
}

console.log(getDomain("user@gmail.com"))
*/




/* Задача 5
const isValidPirce = function(value) {
    value = Number(value)
    if (value != NaN && Number.isFinite(value) === true && value >= 0) {
        return true
    } else {
        return false
    }
}

console.log(isValidPirce(99.99))
*/



/* Задача 6
const truncateText = function(text, maxLength) {
    if (text.length <= maxLength) {
        return text
    } else {
        text = text.slice(0, maxLength) + "..."
        return text
    }
}

console.log(truncateText("JavaScript is awesome", 10))
*/




/* Задача 7
const splitPrice = function(price) {
    price = String(price)
    const index = price.indexOf(".")

    if (price !== NaN) {
        const num = {
            integer: 0,
            fraction: 0
        }
        
        if (index === -1) {
            num.integer = price
            num.fraction = "0"
        } else {
            num.integer = price.slice(0, index)
            num.fraction = price.slice(index+1)
        }
        
    
        return num
    } else {
        return "Ошибка, неправильный ввод"
    }    
}

console.log(splitPrice("-1"))
*/




const formatNumber = function(number) {
    if (number <= 999) {
        return "Число маленькое"
    } else {
        number = String(number)
        let newNumber = number.slice(0, 1) + " " + number.slice(1)

        for (let i = 2; i < number.length; i += 3) {
            if (i + 3 <= number.length) {
                newNumber = newNumber.slice(0, i + 3) + " " + newNumber.slice(i + 3)
            } else {
                break
            }
        }

        return newNumber
    }
}

console.log(formatNumber(10000))