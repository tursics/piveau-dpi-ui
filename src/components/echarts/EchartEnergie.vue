<template>
  <div id="echartEnergie" >

  </div>
</template>

<script>
import { defineComponent } from 'vue'
import * as echarts from 'echarts'

export default defineComponent({
  mounted() {
    // Initialize the echarts instance based on the prepared dom
    var myChart = echarts.init(document.getElementById('echartEnergie'));

    // Specify the configuration items and data for the chart
    var colors = ['#5470c6', '#91cc75', '#fac858', '#ee6666'];

    var header_size = 20

    var text_size = 15

    var font_family = 'Inter Variable'

    //var data = {'Wind':0, 'Solar':22, 'Biomasse':26.5, 'Wasser':51.5, 'Anteil': 12, 'link': 'https://www.karten.energieatlas.bayern.de/start/?c=677751,5422939&z=8.01&l=atkis,37864384-e4fe-47de-8227-619bd33e1eda&t=energie'}
    var data = { 'Wind': 65.8, 'Solar': 10.2, 'Biomasse': 23.9, 'Wasser': 0.08, 'Anteil': 6.7, 'link': 'https://www.karten.energieatlas.bayern.de/start/?c=677751,5422939&z=8.01&l=atkis,37864384-e4fe-47de-8227-619bd33e1eda&t=energie' }

    var axis_max = Math.ceil(Math.max(data['Wind'], data['Solar'], data['Biomasse'], data['Wasser']) / 10) * 10

    var axis_interval = 10

    var option = {
      textStyle: { fontFamily: font_family },
      title: [{
        text: 'Strom aus erneuerbaren Energien...',
        left: '3%',
        textStyle: { fontSize: header_size }
      },

      // KPIs
      {
        text: data['Wind'].toLocaleString() + '%',
        subtext: 'Wind',
        top: 40,
        left: '8%',
        textStyle: { color: '#0172AD', fontSize: header_size },
        subtextStyle: { color: '#0172AD', fontSize: text_size }
      },

      {
        text: data['Solar'].toLocaleString() + '%',
        subtext: 'Solar',
        top: 40,
        left: '30%',
        textStyle: { color: '#A9242C', fontSize: header_size },
        subtextStyle: { color: '#A9242C', fontSize: text_size }
      },

      {
        text: data['Biomasse'].toLocaleString() + '%',
        subtext: 'Biomasse',
        top: 40,
        left: '52%',
        textStyle: { color: '#3D6E26', fontSize: header_size },
        subtextStyle: { color: '#3D6E26', fontSize: text_size }
      },

      {
        text: data['Wasser'].toLocaleString() + '%',
        subtext: 'Wasser',
        top: 40,
        left: '75%',
        textStyle: { color: '#872E8F', fontSize: header_size },
        subtextStyle: { color: '#872E8F', fontSize: text_size }
      },
      {
        subtext: ['Das sind {bold|' + data['Anteil'].toLocaleString() + '%} der Energieproduktion im Landkreis.'].join('\n'),
        bottom: 60,
        left: '3%',
        subtextStyle: { fontSize: text_size, rich: { bold: { fontWeight: 'bold', fontSize: 16 } } }
      },

      //Link
      {
        text: 'zum Datensatz >',
        bottom: '5%',
        right: '10%',
        textStyle: { color: '#0172AD', fontSize: text_size },
        link: data['link']
      }
      ],

      tooltip: {
        trigger: 'item',
        backgroundColor: '#FAFAFB',
        valueFormatter: (value) => value.toLocaleString(),
      },
      grid: {
        backgroundColor: '#FAFAFB',
        height: 130,
        width: 372,
        top: 110,
        left: '3%',
        show: true // Set background color for the data canvas
      },
      xAxis: {
        type: 'category',
        data: ['Wind', 'Solar', 'Biomasse', 'Wasser'],
        //data: parsedData["label"],
        show: false
      },
      yAxis: {
        type: 'value',
        splitLine: {
          show: false
        },
        min: 0,
        max: axis_max,
        interval: axis_interval,
        position: 'right',
        axisLabel: {
          formatter: function (value, index) {
            if (index === 0 || index === axis_max / axis_interval) { // Display only first and last labels
              return value + '%';
            } else {
              return '';
            }
          }
        },
        axisTick: {
          show: true, // Show axis ticks
          alignWithLabel: true, // Align ticks with labels
          lineStyle: {
            width: 0.5 // Set width of the tick stroke
          },
        }
      },
      series: [
        {
          data: [
            {
              value: data['Wind'], itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: '#6BC7F2'
                  },
                  {
                    offset: 1,
                    color: '#BCE4F8'
                  }
                ]),
                borderColor: '#117AB1',
                borderWidth: 2,
                borderWidthBottom: 0
              }
            },
            {
              value: data['Solar'], itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: '#FD9EA3'
                  },
                  {
                    offset: 1,
                    color: '#FCD3D7'
                  }
                ]),
                borderColor: '#AC262E',
                borderWidth: 2,
              }
            },
            {
              value: data['Biomasse'], itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: '#9CDB7E'
                  },
                  {
                    offset: 1,
                    color: '#D5ECCB'
                  }
                ]),
                borderColor: '#3A6D22',
                borderWidth: 2,
              }
            },
            {
              value: data['Wasser'], itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: '#F3A7F9'
                  },
                  {
                    offset: 1,
                    color: '#F7D6FA'
                  }
                ]),
                borderColor: '#872B8F',
                borderWidth: 2,
              }
            }],
          type: 'bar',
          barWidth: '30%'
        }
      ]
    };

    // Display the chart using the configuration items and data just specified.
    myChart.setOption(option);
  }
})
</script>
