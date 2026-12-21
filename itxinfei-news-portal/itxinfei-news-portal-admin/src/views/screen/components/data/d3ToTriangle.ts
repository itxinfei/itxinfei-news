/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏三角图绘制（d3）
 */

import * as d3 from 'd3'

class D3ToTriangle {
  width = 400
  height = 400
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined> | null = null

  init(
    svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
    width: number,
    height: number,
    color: string,
    top: number,
    right: number,
    bottom: number,
    left: number
  ): void {
    this.width = width
    this.height = height
    this.svg = svg
    const centerX = Math.floor(this.width / 2)
    const points = `${centerX} ${top},${left} ${height - bottom},${width - right} ${height - bottom}`
    this.svg
      .append('polygon')
      .attr('points', points)
      .attr('fill', color)
      .attr('stroke', color)
      .attr('stroke-width', '0.7')
  }
}

export default new D3ToTriangle()
