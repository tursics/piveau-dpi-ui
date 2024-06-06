<template>
  <div id="echartMobile" >

  </div>
</template>

<script>
import { defineComponent } from 'vue'
import * as echarts from 'echarts'

export default defineComponent({
  mounted() {
    // Initialize the echarts instance based on the prepared dom
    var myChart = echarts.init(document.getElementById('echartMobile'));

    // Specify the configuration items and data for the chart

    var header_size = 20

    var text_size = 15

    var font_family = 'Inter Variable'

    var fill_colors = ['#67C5F0', '#9ADB7C', '#FF9FA4'];

    var colors = ['#0172AD', '#3D6E26', '#A9242C']

    var data = { '2G': 100.0, '4G': 100.0, '5G': 98.7, 'link': 'https://open.bydata.de/datasets/6b0b713d-1a68-4a78-8730-83823d4407bf~~1?locale=de' }//{'2G':98.5, '4G':87.3, '5G':73.9, 'link':'https://open.bydata.de/datasets/6b0b713d-1a68-4a78-8730-83823d4407bf~~1?locale=de'}

    const gaugeData = [
      {
        value: data['5G'],
        name: '5G',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [//RadialGradient(0.02, 0.3, 1, [
            {
              offset: 0,
              color: 'rgba(103, 197, 240, 1)'
            },
            {
              offset: 1,
              color: 'rgba(103, 197, 240, 0.4)'
            }
          ]),//fill_colors[0],
          borderColor: colors[0]
        },
      },
      {
        value: data['4G'],
        name: '4G',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [//RadialGradient(0.02, 0.3, 1, [
            {
              offset: 0,
              color: 'rgba(154, 219, 124, 1)'
            },
            {
              offset: 1,
              color: 'rgba(154, 219, 124, 0.4)'
            }
          ]),//fill_colors[1],
          borderColor: colors[1]
        },
      },
      {
        value: data['2G'],
        name: '2G',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [//RadialGradient(0.02, 0.3, 1, [
            {
              offset: 0,
              color: 'rgba(255, 159, 164, 1)'
            },
            {
              offset: 1,
              color: 'rgba(255, 159, 164, 0.4)'
            }
          ]),//fill_colors[2],
          borderColor: colors[2]
        },
      }
    ];
    var option = {
      textStyle: { fontFamily: font_family },
      title: [{
        text: 'Mobilfunknetzabdeckung'
      },

      //KPIs
      {
        text: data['5G'].toLocaleString() + '%',
        subtext: '5G',
        top: 40,
        left: '3%',
        textStyle: { color: colors[0], fontSize: header_size },
        subtextStyle: { color: colors[0], fontSize: text_size }
      },
      {
        text: data['4G'].toLocaleString() + '%',
        subtext: '4G',
        top: 100,
        left: '3%',
        textStyle: { color: colors[1], fontSize: header_size },
        subtextStyle: { color: colors[1], fontSize: text_size }
      },
      {
        text: data['2G'].toLocaleString() + '%',
        subtext: '2G',
        top: 160,
        left: '3%',
        textStyle: { color: colors[2], fontSize: header_size },
        subtextStyle: { color: colors[2], fontSize: text_size }
      },

      //Link
      {
        text: 'zum Datensatz >',
        bottom: '5%',
        right: '3%',
        textStyle: { color: '#0172AD', fontSize: text_size },
        link: data['link']
      }


      ],
      tooltip: {
        trigger: 'item',
        backgroundColor: '#FAFAFB',
        valueFormatter: (value) => value.toLocaleString(),
      },
      series: [
        {
          type: 'gauge',
          startAngle: 90,
          endAngle: -270,
          center: ['61%', '45%'],
          radius: '62%',//120,
          pointer: {
            show: false
          },
          progress: {
            show: true,
            overlap: false,
            roundCap: true,
            clip: false,
            itemStyle: {
              borderWidth: 1
            }
          },
          axisLine: {
            show: false,
            lineStyle: {
              width: 40
            }
          },
          splitLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            show: false
          },
          data: gaugeData,
          title: {
            show: false,
          },
          detail: {
            show: true,
            color: '#FAFAFB',
            backgroundColor: 'FAFAFB',
            width: '200%',//244,
            height: 244,
            offsetCenter: [0, 0]
          },
          backgroundColor: '#FAFAFB',
        },
      ]
    };

    // Display the chart using the configuration items and data just specified.
    myChart.setOption(option);
  }
});
</script>
