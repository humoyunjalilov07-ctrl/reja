// console.log('Jack Ma maslahatlari')
// const list = [
// 	'yahshi talaba boling', // 0-20
// 	'togri boshliq tanlang va koproq hato qiling', // 20-30
// 	'uzingizga ishlashingizni boshlang', // 30-40
// 	'siz kuchli bolgan narsalarni qiling', //40-50
// 	'yoshlarga investitsiya qiling', // 50-60
// 	'endi dam oling, foydasi yoq endi', // 60
// ]
// =============call back============
// function maslahatBering(age, callback) {
// 	if (typeof age !== 'number') callback('insert a number', null)
// 	else if (age >= 60) callback(null, list[5])
// 	else if (age >= 50) callback(null, list[4])
// 	else if (age >= 40) callback(null, list[3])
// 	else if (age >= 30) callback(null, list[2])
// 	else if (age >= 20) callback(null, list[1])
// 	else {
// 		setInterval(() => {
// 			callback(null, list[0])
// 		}, 1000)
// 	}
// }

// maslahatBering(60, (err, data) => {
// 	if (err) console.log('ERROR:', err)
// 	else {
// 		console.log('javob1:', data)
// 		maslahatBering(50, (err, data) => {
// 			if (err) console.log('ERROR:', err)
// 			else {
// 				console.log('javob2:', data)
// 				maslahatBering(40, (err, data) => {
// 					if (err) console.log('ERROR:', err)
// 					else {
// 						console.log('javob3:', data)
// 					}
// 				})
// 			}
// 		})
// 	}
// })

// // =======================async - await     then catch=================================================
// async function maslahatBering(age) {
// 	if (typeof age !== 'number') throw new Error('iltimos raqam kiriting')
// 	else if (age >= 60) return list[5]
// 	else if (age >= 50) return list[4]
// 	else if (age >= 40) return list[3]
// 	else if (age >= 30) return list[2]
// 	else if (age >= 20) return list[1]
// 	else {
// 		setTimeout(() => {
// 			return list[0]
// 		}, 5000)
// 	}
// }

// maslahatBering(10)
// 	.then(data => {
// 		console.log('maslahat', data)
// 	})
// 	.catch(err => {
// 		console.log('Error', err)
// 	})

// =======================async - await  promise   then catch=================================================
// async function maslahatBering(age) {
// 	return new Promise((resolve, reject) => {
// 		if (typeof age !== 'number') reject('iltimos raqam kiriting')
// 		else if (age >= 60) resolve(list[5])
// 		else if (age >= 50) resolve(list[4])
// 		else if (age >= 40) resolve(list[3])
// 		else if (age >= 30) resolve(list[2])
// 		else if (age >= 20) resolve(list[1])
// 		else {
// 			setInterval(() => {
// 				resolve(list[0])
// 			}, 5000)
// 			setInterval(() => {
// 				resolve(list[5])
// 			}, 10000)
// 		}
// 	})
// }

// maslahatBering(10)
// 	.then(data => {
// 		console.log('maslahat : ', data)
// 		maslahatBering(200)
// 			.then(data => {
// 				console.log('maslahat : ', data)
// 			})
// 			.catch(err => {
// 				console.log('Error', err)
// 			})
// 	})
// 	.catch(err => {
// 		console.log('Error', err)
// 	})

// // ======================= async - await   async---- await=================================================
// async function maslahatBering(age) {
// 	if (typeof age !== 'number') throw new Error('iltimos raqam kiriting')
// 	else if (age >= 60) return list[5]
// 	else if (age >= 50) return list[4]
// 	else if (age >= 40) return list[3]
// 	else if (age >= 30) return list[2]
// 	else if (age >= 20) return list[1]
// 	else {
// 		setTimeout(() => {
// 			return list[0]
// 		}, 5000)
// 	}
// }

// ;(async function () {
// 	let result = await maslahatBering(25)
// 	console.log('Maslahat 1 :', result)
// 	result = await maslahatBering(35)
// 	console.log('Maslahat 1 :', result)
// 	result = await maslahatBering(45)
// 	console.log('Maslahat 1 :', result)
// })()
// const moment = require('moment')

// class Shop {
// 	constructor(non, gosht, sut) {
// 		this.non = non
// 		this.gosht = gosht
// 		this.sut = sut
// 	}

// 	qoldiq() {
// 		const vaqt = moment().format('HH:mm')
// 		const natija = `Hozir ${vaqt} da ${this.non}ta non, ${this.gosht}kg gosht va ${this.sut}l sut mavjud!`
// 		console.log(natija)
// 		return natija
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

// 	qabul(mahsulot, soni) {
// 		const vaqt = moment().format('HH:mm')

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
// }

// // Tekshirish:
// const shop = new Shop(4, 5, 2)
// shop.qoldiq()
// shop.sotish('non', 3)
// shop.qabul('sut', 4)
// shop.qoldiq()

function findDoublers(soz) {
	let count = 0

	for (let i = 0; i < soz.length; i++) {
		if (soz[i] === soz[i + 1]) {
			count++
			if (count >= 2) return true
		} else {
			console.log('Bunday bir xil harfli soz  mavjud emas')
		}
	}
}

const result = findDoublers('lsalom')
console.log(result)
