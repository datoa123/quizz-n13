const express = require('express')
const app = express()
const port = 5000

app.use(express.json());

let cars = [
    { id: 1, brand: 'Toyota', model: 'Camry', year: 2021, price: 25000, color: 'Black' },
    { id: 2, brand: 'BMW', model: 'M5', year: 2023, price: 105000, color: 'Blue' },
    { id: 3, brand: 'Honda', model: 'Civic', year: 2019, price: 18000, color: 'White' }
];

app.get('/api/cars', (req, res) => {
    res.json(cars);
    res.status(200).json(cars);
})

app.get('/api/cars/:id', (req, res) => {
    const carsId = +req.params.id;
    const findId = cars.find(car => car.id === carsId);

    if (!findId) {
        res.status(404).send("error: 'მანქანა ამ ID-ით ვერ მოიძებნა'")
    }else{
        res.status(200).json(findId);
    }
})

app.post('/api/cars', (req, res) => {
    const {brand, model, year, price, color} = req.body.params;
    const addCar = {
        brand: brand,
        model: model,
        year: year,
        price: price,
        color: color,
        id: req.params.id + 1
    }

    if (!addCar){
        res.sendStatus(400).send("error: 'ბრენდი და მოდელი სავალდებულოა!'")
    }else{
        res.status(200).json(addCar);
    }

    cars.push(addCar);
})

app.delete('/api/cars/:id', (req, res) => {
    const carId = +req.params.id;
    const findId = cars.find(car => car.id === carId);

    if (!findId) {
        res.status(404).send("error: 'მანქანა ამ ID-ით ვერ მოიძებნა'")
    }else{
        res.status(200).json(findId);
    }

    cars.splice(findId.id);
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})