import { BarChart, LineChart } from 'echarts/charts'
import { AxisPointerComponent, DataZoomComponent, GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { init, use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

use([LineChart, BarChart, GridComponent, TooltipComponent, AxisPointerComponent, LegendComponent, DataZoomComponent, CanvasRenderer])

export { init }
export type { EChartsType } from 'echarts/core'
export type { EChartsOption } from 'echarts'
