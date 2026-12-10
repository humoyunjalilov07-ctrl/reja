console.log('Web serverni boshlash')
const express = require('express')
const app = express()
const http = require('http')

//MOMGO DB call - chaqrish
const db = require('./server').db()
const mongodb = require('mongodb')

// 1  Kirish kodlari
app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 2  Session code

// 3 Views code
app.set('views', 'views')
app.set('view engine', 'ejs')

// 4  Routing code

app.post('/create-item', (req, res) => {
	// step 1  Front end dan back endga sorov yuborish
	console.log('User entered /create-item')
	//  step 2 Back endga kirish
	console.log(req.body)
	const new_reja = req.body.reja
	// step 3  back enddan databasega jonash

	db.collection('plans').insertOne({ reja: new_reja }, (err, data) => {
		// step 4  back endagi malumotni db ga yozish
		console.log(data.ops)
		res.json(data.ops[0])
	})
})

app.post('/delete-item', (req, res) => {
	const id = req.body.id
	db.collection('plans').deleteOne(
		{ _id: new mongodb.ObjectId(id) },
		function (err, data) {
			res.json({ state: 'success' })
		},
	)
})
app.post('/edit-item', (req, res) => {
	const data = req.body
	console.log(data)
	db.collection('plans').findOneAndUpdate(
		{ _id: new mongodb.ObjectId(data.id) },
		{ $set: { reja: data.new_input } },
		function (err, data) {
			res.json({ state: 'success' })
		},
	)
})

app.post('/delete-all', (req, res) => {
	if (req.body.delete_all) {
		db.collection('plans').deleteMany(function () {
			res.json({ state: 'hamma rejalar ochiriladi' })
		})
	}
})

// step 1  Front end dan back endga sorov yuborish
app.get('/', function (req, res) {
	//  step 2 Back endga kirish
	console.log('User entered /')
	// step 3  back enddan databasega jonash
	db.collection('plans')
		.find()
		.toArray((err, data) => {
			// step 4 DB dan malumotni olishi
			if (err) {
				console.log(err)
				res.end('Something went wrong')
			} else {
				// step 5 back endda HTML qurildi va frontendga jonatildi

				res.render('reja', { items: data })
			}
		})
})

module.exports = app
