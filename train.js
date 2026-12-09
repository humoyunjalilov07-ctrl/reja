// console.log('Jack Ma maslahatlari')
// const list = [
// 	'yahshi talaba boling', // 0-20
// 	'togri boshliq tanlang va koproq hato qiling', // 20-30
// 	'uzingizga ishlashingizni boshlang', // 30-40
// 	'siz kuchli bolgan narsalarni qiling', //40-50
// 	'yoshlarga investitsiya qiling', // 50-60
// 	'endi dam oling, foydasi yoq endi', // 60
// ]

// ===========================================================================
// Callback functions
// function maslahatBering(a, callback) {
// 	if (typeof a !== 'number') callback('insert a number', null)
// 	else if (a <= 20) callback(null, list[0])
// 	else if (a > 20 && a <= 30) callback(null, list[1])
// 	else if (a > 30 && a <= 40) callback(null, list[2])
// 	else if (a > 40 && a <= 50) callback(null, list[3])
// 	else if (a > 50 && a <= 60) callback(null, list[4])
// 	else {
// 		setInterval(function () {
// 			callback(null, list[5])
// 		}, 1000)
// 	}
// }

// console.log('passed here 0')
// maslahatBering(65, (err, data) => {
// 	if (err) console.log('ERROR:', err)
// 	else {
// 		console.log('javob:', data)
// 	}
// })
// console.log('passed here 1')

// ===========================================================================
//Async functions
// async function maslahatBering(a) {
// 	if (typeof a !== 'number') throw new Error('insert a number', null)
// 	else if (a <= 20) return (null, list[0])
// 	else if (a > 20 && a <= 30) return list[1]
// 	else if (a > 30 && a <= 40) return list[2]
// 	else if (a > 40 && a <= 50) return list[3]
// 	else if (a > 50 && a <= 60) return list[4]
// 	else {

// 		return new Promise((resolve, reject) => {
// 			setTimeout(function () {
// 				resolve(list[5])
// 			}, 5000)
// 		})
// 	}
// }
// ===========================================================================
// call=>via  then/catch
// console.log('passed here 0')
// maslahatBering(25)
// 	.then(data => {
// 		console.log('javob:', data)
// 	})
// 	.catch(err => {
// 		console.log('ERROR', err)
// 	})
// console.log('passed here 1')
// ===========================================================================
//call=>via asyn/await
// async function run() {
// 	let javob = await maslahatBering(20)
// 	console.log(javob)
// 	javob = await maslahatBering(70)
// 	console.log(javob)
// 	javob = await maslahatBering(55)
// 	console.log(javob)
// }

// run()
// ===========================================================================

// A-TASK: countLetter

// function countLetter(letter, word) {
// 	let count = 0
// 	for (let i = 0; i < word.length; i++) {
// 		if (word[i] === letter) count++
// 	}
// 	return count
// }

// const natija = countLetter('a', 'panajam pa taparam mahpratholam')
// console.log(natija)

// function harfSana(harf, soz) {
// 	let count = 0
// 	for (let i = 0; i < soz.length; i++) {
// 		if (soz[i] === harf) count++
// 	}
// 	return count
// }

// const natija = harfSana('s', 'zso')
// console.log(natija)

// const a = 'wdknfvwune912398402efrncvjsdnvun24f3284ru35gubrvu248h429uerv34ubf'

// function countNum(a) {
// 	let count = 0
// 	// console.log(a.length)
// 	for (let i = 0; i < a.length; i++) {
// 		if (a[i] >= 0 && a[i] <= 9) count++
// 	}
// 	return count
// }
// const natija = countNum('3dknfvwune912398402efrncvjsdnvun24')
// console.log(natija)

function checkContent(soz1, soz2) {
	if (soz1.length === soz2.length) {
		for (let i = 0; i < soz1.length; i++) {
			if (!soz2.includes(soz1[i])) {
				return false
			} else {
				return true
			}
		}
	} else {
		return false
	}
}

console.log(checkContent('salo', 'salom'))
