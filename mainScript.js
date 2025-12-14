const canvas = document.getElementById("myCanvas")

canvas.width = 200;




const ctx = canvas.getContext("2d")
const road = new Road(canvas.width / 2, canvas.width * 0.9)

function generateCars(N) {
    const cars = []
    for (let i = 1; i <= N; i++) {
        cars.push(new Car(road.getLaneCenter(1), 100, 30, 50, "SELF", 3))
    }
    return cars

}


N = 1

const cars = generateCars(N)
let bestCar = cars[0]
if (localStorage.getItem("bestBrain")) {

    for (let i = 0; i < cars.length; i++) {
        cars[i].brain = JSON.parse(localStorage.getItem("bestBrain"))
        if (i != 0) {
            NeuralNetwork.mutate(cars[i].brain, 0.2)
        }

    }

}

const traffic = [
    new Car(road.getLaneCenter(1), -100, 30, 50, "DUMMY", 2),
    new Car(road.getLaneCenter(0), -300, 30, 50, "DUMMY", 2),
    new Car(road.getLaneCenter(2), -300, 30, 50, "DUMMY", 2),
    new Car(road.getLaneCenter(0), -500, 30, 50, "DUMMY", 2),
    new Car(road.getLaneCenter(1), -500, 30, 50, "DUMMY", 2),

    new Car(road.getLaneCenter(2), -700, 30, 50, "DUMMY", 2),
    new Car(road.getLaneCenter(0), -600, 30, 50, "DUMMY", 2),
]

function save() {
    localStorage.setItem("bestBrain", JSON.stringify(bestCar.brain))
}

function discard() {
    localStorage.removeItem("bestBrain")
}



animate()

function animate() {

    for (let i = 0; i < traffic.length; i++) {
        traffic[i].update(road.borders, []);
    }
    for (let i = 0; i < cars.length; i++) {
        cars[i].update(road.borders, traffic)
    }

    bestCar = cars.find(c => c.y == Math.min(...cars.map(c => c.y)))
    canvas.height = window.innerHeight // whem resizing canvas this way it becomes clear
    ctx.save()
    ctx.translate(0, -bestCar.y + canvas.height * 0.7) // to move main camera
    road.draw(ctx)

    for (let i = 0; i < traffic.length; i++) {
        traffic[i].draw(ctx, "red")

    }

    ctx.globalAlpha = 0.2


    for (let i = 0; i < cars.length; i++) {
        cars[i].draw(ctx, "blue")
    }

    ctx.globalAlpha = 1
    bestCar.draw(ctx, "blue", true)

    ctx.restore()

    requestAnimationFrame(animate) // calls the animate method again  and again


}