/* Задача 1
function getUnique(arr) {
    const uniqueArr = new Set(arr)

    return [...uniqueArr]
}


console.log(getUnique([1,2,3,3,2,1,2,3]))
*/

/* Задача 2
function countWords(words) {
    const result = new Map()
    for (word of words) {
        if (result.has(word) === false) {
            result.set(word, 1)
        } else {
            result.set(word, result.get(word) + 1)
        }
    }

    return result
}


console.log(countWords(["js", "html", "js", "css", "js", "html"]))
*/


/* Задача 3
function hasDuplicates(arr) {
    const uniqueArr = new Set(arr)

    if (arr.length === uniqueArr.size) {
        return false
    } else {
        return true
    }
}

console.log(hasDuplicates([1,2,3,1]))
*/


/* Задача 4
function getIntersection(arr1, arr2) {
    return new Set(arr1.filter(elem => arr2.includes(elem)))
}


console.log(getIntersection([1,1,2,3,4,4,5], [1,2,2,8,9,4,4]))
*/


/* Задача 5 Я знаю что это неправильное решение
const groupByRole = (users) =>{
    const result = new Map(users.reduce((acc, user) => {
        let foundKey = false

        for (const arr of acc) {
            if (arr[0] === user.role) {
                arr[1].push(user.name)
                foundKey = true
                break
            }
        }

        if (foundKey === false) {
            acc.push([user.role, [user.name]])
        }

        return acc
    }, []))

    return result
}


const users = [
    {name: "Аня", role: "admin"},
    {name: "Борис", role: "user"},
    {name: "Вика", role: "admin"}
]


console.log(groupByRole(users))
*/



const invertMap = (map) => {
    const result = new Map()

    map.forEach((value, key) => {
        if (result.has(value)) {
            result.get(value).push(key)
        } else {
            result.set(value, [key])
        }
    }
    );

    return result
}


console.log(invertMap(new Map([["a", 1],["b",2],["c",1]])))