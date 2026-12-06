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
