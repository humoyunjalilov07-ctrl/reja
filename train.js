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
// =====================================================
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
// =====================================================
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
// =====================================================
// function checkContent(soz1, soz2) {
// 	if (soz1.length === soz2.length) {
// 		for (let i = 0; i < soz1.length; i++) {
// 			if (!soz2.includes(soz1[i])) {
// 				return false
// 			} else {
// 				return true
// 			}
// 		}
// 	} else {
// 		return false
// 	}
// }

// console.log(checkContent('salo', 'salom'))
// =====================================================

//======================================
// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin. MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
//========================================

// const moment = require('moment')

// class shop {
// 	constructor(non, gosht, sut) {
// 		this.non = non

// 		this.gosht = gosht

// 		this.sut = sut
// 	}

// 	qoldiq() {
// 		const vaqt = moment().format('YYYY-MM-DD HH:mm')

// 		return `Hozir ${vaqt} da ${this.non} ta non, ${this.gosht} kg gosht va ${this.sut} l sut mavjud`
// 	}

// 	qabul(non, gosht, sut) {
// 		const vaqt = moment().format('YYYY-MM-DD HH:mm')

// 		this.non += non

// 		this.gosht += gosht

// 		this.sut += sut

// 		console.log(
// 			`Mahsulotlar qabul qilindi, dokonda ${this.non} ta non, ${this.gosht} kg gosht ${this.sut} l sut bor, qabul vaqrti:${vaqt},`,
// 		)
// 	}

// 	sotish(non, gosht, sut) {
// 		const vaqt = moment().format('YYYY-MM-DD HH:mm')

// 		if ((this.non > non, this.gosht > gosht, this.sut > sut)) {
// 			this.non -= non

// 			this.gosht -= gosht

// 			this.sut -= sut

// 			console.log(
// 				`Dokondandan ${non} non , ${gosht} kg gosht , ${sut} l sut sotildi va qoldiq ${this.non}non ${this.gosht} kg gosht ${this.sut} l sut ,`,
// 			)
// 		} else {
// 			console.log(`sizning balansingiz yetarli emas: ${this.non} ta `)
// 		}
// 	}
// }

// const shop1 = new shop(4, 3, 5)

// shop1.sotish(2, 2, 2)

//============================  bu mustaqil yozilgan  ish   togrilangan varyant pastda ===================================================================================
//===============================================================================================================
//===============================================================================================================

// const moment = require('moment')

// class shop {
// 	constructor(non, gosht, sut) {
// 		this.non = non
// 		this.gosht = gosht
// 		this.sut = sut
// 	}

// 	qoldiq() {
// 		const vaqt = moment().format('YYYY-MM-DD  HH:mm')
// 		const natija = `Hozir ${vaqt} da ${this.non} ta non,  ${this.gosht} kg gosht va  ${this.sut} l sut mavjud`
// 		return natija
// 	}

// 	qabul(mahsulot, soni) {
// 		const vaqt = moment().format('YYYY-MM-DD  HH:mm')
// 		if (mahsulot === 'non') {
// 			this.non += soni
// 			console.log(`Hozir ${vaqt} da ${soni}ta non qabul qilindi!`)
// 		} else if (mahsulot === 'gosht') {
// 			this.gosht += soni
// 			console.log(`Hozir ${vaqt} da ${soni}kg gosht qabul qilindi!`)
// 		} else if (mahsulot === 'sut') {
// 			this.sut += soni
// 			console.log(`Hozir ${vaqt} da ${soni}l sut qabul qilindi!`)
// 		} else {
// 			console.log(`Hozir ${vaqt} da bunday mahsulot qabul qilinmaydi!`)
// 		}
// 	}

// 	sotish(mahsulot, soni) {
// 		const vaqt = moment().format('HH:mm')

// 		if (mahsulot === 'non') {
// 			if (this.non >= soni) {
// 				this.non -= soni
// 				console.log(`Hozir ${vaqt} da ${soni}ta non sotildi!`)
// 			} else {
// 				console.log(
// 					`Hozir ${vaqt} da dokonda yetarli non yo'q (bori: ${this.non}ta)`,
// 				)
// 			}
// 		} else if (mahsulot === 'gosht') {
// 			if (this.gosht >= soni) {
// 				this.gosht -= soni
// 				console.log(`Hozir ${vaqt} da ${soni}kg gosht sotildi!`)
// 			} else {
// 				console.log(
// 					`Hozir ${vaqt} da dokonda yetarli gosht yo'q (bori: ${this.gosht}kg)`,
// 				)
// 			}
// 		} else if (mahsulot === 'sut') {
// 			if (this.sut >= soni) {
// 				this.sut -= soni
// 				console.log(`Hozir ${vaqt} da ${soni}l sut sotildi!`)
// 			} else {
// 				console.log(
// 					`Hozir ${vaqt} da dokonda yetarli sut yo'q (bori: ${this.sut}l)`,
// 				)
// 			}
// 		} else {
// 			console.log(`Hozir ${vaqt} da bunday mahsulot mavjud emas!`)
// 		}
// 	}
// }

// const shop1 = new shop(10, 10, 10)
// shop1.sotish('non', 3)
//===================================================================================================

// function aylantir(soz) {
// 	const harf = soz.split('')
// 	const teskari = harf.reverse()
// 	const jamla = teskari.join('')
// 	console.log(jamla)
// }

// aylantir('salom')

//===================================================================================================

// function findDoublers(soz) {
// 	for (let i = 0; i < soz.length - 1; i++) {
// 		if (soz[i] === soz[i + 1] || soz.slice(i + 1).includes(soz[i])) {
// 			return true
// 		}
// 	}
// 	return false
// }
// const result = findDoublers('ssallom')
// console.log(result)

//==================================================================================================
function countVowels(soz) {
	const unlilar = 'aeiou'
	let count = 0

	for (const letter of soz.toLowerCase()) {
		if (unlilar.includes(letter)) {
			count++
		}
	}
	return count
}
console.log(countVowels('hellooo'))
