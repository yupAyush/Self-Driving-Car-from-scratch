class Road {
    constructor(x, width, laneCount = 3) {
        this.x = x
        this.width = width
        this.laneCount = laneCount
        this.left = x - width / 2
        this.right = x + width / 2
        const infinity = 1000000
        this.top = -infinity
        this.bottom = infinity
        const topleft = { x: this.left, y: this.top }
        const topRight = { x: this.right, y: this.top }
        const bottomleft = { x: this.left, y: this.bottom }
        const bottomRight = { x: this.right, y: this.bottom }
        this.borders = [
            [topleft, bottomleft],
            [topRight, bottomRight]
        ]
    }

    getLaneCenter(laneIndex) {
        const laneWidth = this.width / this.laneCount
        return this.left + laneWidth / 2 + Math.min(laneIndex, this.laneCount - 1) * laneWidth // to get the center of the lane 

    }
    draw(ctx) {
        ctx.lineWidth = 5
        ctx.strokeStyle = "white"

        for (let i = 1; i <= this.laneCount - 1; i++) {
            const x = lerp(this.left, this.right, i / this.laneCount)

            ctx.setLineDash([20, 20]) // gap of 20 by 20


            ctx.beginPath()
            ctx.moveTo(x, this.top) // drawing boundries 
            ctx.lineTo(x, this.bottom)
            ctx.stroke()



        }
        ctx.setLineDash([])
        this.borders.forEach(border => {
            ctx.beginPath()
            ctx.moveTo(border[0].x, border[0].y)
            ctx.lineTo(border[1].x, border[1].y)
            ctx.stroke()
        })


    }

}