/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏中心螺旋图绘制（d3）
 */

import * as d3 from 'd3'

interface Point {
  x: number
  y: number
}

class D3ToCore {
  width = 400
  height = 400
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined> | null = null
  x: d3.ScaleLinear<number, number> | null = null
  y: d3.ScaleLinear<number, number> | null = null
  center: Point = { x: 0, y: 0 }
  previous: Point = { x: 0, y: 0 }
  points: Point[][] = []

  init(svg: d3.Selection<SVGSVGElement, unknown, null, undefined>, width: number, height: number): void {
    this.width = width
    this.height = height
    this.svg = svg
    this.x = d3.scaleLinear().domain([-2, 2]).range([100, width - 100])
    this.y = d3.scaleLinear().domain([-2, 2]).range([height - 100, 100])
    this.previous = this.center = { x: width / 2, y: height / 2 }
  }

  position(r: number, index: number): void {
    for (let i = 0; i < r + 30; i += 30) {
      const y = i > r ? r : i
      const r2 = Math.pow(r, 2)
      const y2 = Math.pow(y, 2)
      const x = Math.sqrt(r2 - y2)
      if (y === r) {
        y - 3
      }
      if (x >= 0) {
        this.stepCircle(index, this.quadrant(x, y, 1, -1))
        this.stepCircle(index, this.quadrant(x, y, -1, -1))
        this.stepCircle(index, this.quadrant(x, y, -1, 1))
        this.stepCircle(index, this.quadrant(x, y, 1, 1))
      }
    }
  }

  quadrant(x: number, y: number, stepX: number, stepY: number): Point {
    return { x: this.center.x + x * stepX, y: this.center.y + y * stepY }
  }

  stepCircle(index: number, pos: Point): void {
    this.points[index] = this.points[index] || []
    this.points[index].push(pos)
    this.svg?.append('circle').attr('r', 3).attr('class', 'point').attr('fill', '#f7503e').attr('cx', pos.x).attr('cy', pos.y)
  }

  drawLine(a: Point, b: Point): void {
    this.svg
      ?.append('line')
      .attr('x1', a.x)
      .attr('y1', a.y)
      .attr('x2', b.x)
      .attr('y2', b.y)
      .attr('stroke', '#f7503e')
      .attr('stroke-width', '0.7')
  }

  drawLineFor(): void {
    if (!this.points[0]) return
    for (let i = 0; i < this.points[0].length; i++) {
      this.drawLine(this.points[0][i], this.points[1][i])
      this.drawLine(this.points[2][i], this.points[1][i])
      this.drawLine(this.points[0][i], this.points[2][i])
      if (i > 3) {
        this.drawLine(this.points[2][i], this.points[3][i - 4])
        this.drawLine(this.points[3][i], this.points[4][i - 4])
      }
    }
  }

  draw(): void {
    this.position(200, 0)
    this.position(230, 1)
    this.position(260, 2)
    this.position(290, 3)
    this.position(400, 4)
    this.drawLineFor()
  }
}

export default new D3ToCore()
