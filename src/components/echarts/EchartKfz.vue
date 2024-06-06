<template>
  <div id="echartKfz" >

  </div>
</template>

<script>
import { defineComponent } from 'vue'
import * as echarts from 'echarts'

export default defineComponent({
  mounted() {
    // Initialize the echarts instance based on the prepared dom
    var myChart = echarts.init(document.getElementById('echartKfz'));

    var colors = ['#A9242C', '#3D6E26', '#0172AD', '#872E8F', '#59A436', '#C44BCE'];

    var header_size = 20

    var text_size = 15

    var font_family = 'Inter Variable, Inter, sans-serif'

    var data = {
      'Jahr': [2018, 2019, 2020, 2021, 2022, 2023],
      'Benzin': [57050, 59373, 60391, 56102, 54044, 53632],
      'Diesel': [35355, 34035, 31774, 29436, 27638, 27632],
      'Hybrid': [2372, 2848, 6745, 9239, 11433, 12873],
      'Elektro': [210, 972, 928, 2047, 3252, 4086],
      'Anteil': { 'Benzin': 54, 'Diesel': 28, 'Hybrid': 13, 'Elektro': 4 }
    }

    var option = {
      textStyle: { fontFamily: font_family },
      title: [{
        text: 'Kraftfahrzeuge nach Antriebsart',
        textStyle: { fontSize: header_size }
      },

      //KPIs
      {
        text: data['Anteil']['Benzin'].toLocaleString() + '%',
        subtext: 'Benzin',
        top: 40,
        left: '3%',
        textStyle: { color: colors[0], fontSize: header_size },
        subtextStyle: { color: colors[0], fontSize: text_size },
      },

      {
        text: data['Anteil']['Diesel'].toLocaleString() + '%',
        subtext: 'Diesel',
        top: 115,
        left: '3%',
        textStyle: { color: colors[1], fontSize: header_size },
        subtextStyle: { color: colors[1], fontSize: text_size }
      },

      {
        text: data['Anteil']['Hybrid'].toLocaleString() + '%',
        subtext: 'Hybrid',
        top: 190,
        left: '3%',
        textStyle: { color: colors[3], fontSize: header_size },
        subtextStyle: { color: colors[3], fontSize: text_size }
      },

      {
        text: data['Anteil']['Elektro'].toLocaleString() + '%',
        subtext: 'Elektro',
        top: 265,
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
        link: 'https://open.bydata.de/datasets?query=kraftfahrzeugbestand&locale=de&catalog=lfstat&page=1&limit=10&categories=TRAN'
      }
      ],

      tooltip: {
        trigger: 'axis',
        backgroundColor: '#FAFAFB',
        valueFormatter: (value) => value.toLocaleString(),
      },
      grid: {
        backgroundColor: '#FAFAFB',
        show: true,
        right: '3%',
        top: '15%',
        height: 224,
        width: '77%',//240,
        containLabel: true
      },
      toolbox: {
        //feature: {
        //    saveAsImage: {}
        //}
      },
      xAxis: {
        //type: 'category',
        boundaryGap: false,
        data: data['Jahr'],
      },
      yAxis: {
        type: 'value',
        splitLine: {
          show: false
        },
        axisLabel: {
          formatter: function (value, index) {
            if (index === 0 || index === 7) { // Display only first and last labels
              return value.toLocaleString();
            } else {
              return '';
            }
          }
        }
      },
      series: [
        {
          name: 'Benzin',
          type: 'line',
          showSymbol: false,
          markPoint: {
            animationDelay: 500,
            data: [{ coord: [data[data.length - 1], 425588.0], name: 'Last Symbol' }],
            symbol: 'circle', // Set symbol shape
            symbolSize: 6, // Set symbol size
            label: {
              show: false // Hide label for the last symbol
            },
            itemStyle: {
              color: colors[0] // Customize symbol color
            }
          },
          itemStyle: { color: colors[0] },
          lineStyle: { type: [20, 5], width: 2 },
          data: data['Benzin']
        },
        {
          name: 'Diesel',
          type: 'line',
          showSymbol: false,
          markPoint: {
            animationDelay: 500,
            data: [{ coord: [data[data.length - 1], 200865.0], name: 'Last Symbol' }],
            symbol: 'circle', // Set symbol shape
            symbolSize: 6, // Set symbol size
            label: {
              show: false // Hide label for the last symbol
            },
            itemStyle: {
              color: colors[4] // Customize symbol color
            }
          },
          itemStyle: { color: colors[4] },
          lineStyle: { type: [5, 5], width: 2 },
          data: data['Diesel']
        },
        {
          name: 'Elektro',
          type: 'line',
          showSymbol: false,
          markPoint: {
            animationDelay: 500,
            data: [{ coord: [data[data.length - 1], 32329.0], name: 'Last Symbol' }],
            symbol: 'circle', // Set symbol shape
            symbolSize: 6, // Set symbol size
            label: {
              show: false // Hide label for the last symbol
            },
            itemStyle: {
              color: colors[2] // Customize symbol color
            }
          },
          itemStyle: { color: colors[2] },
          lineStyle: { width: 2 },
          data: data['Elektro']
        },
        {
          name: 'Hybrid',
          type: 'line',
          showSymbol: false,
          markPoint: {
            animationDelay: 500,
            data: [{ coord: [data[data.length - 1], 103555.0], name: 'Last Symbol' }],
            symbol: 'circle', // Set symbol shape
            symbolSize: 6, // Set symbol size
            label: {
              show: false // Hide label for the last symbol
            },
            itemStyle: {
              color: colors[5] // Customize symbol color
            }
          },
          itemStyle: { color: colors[5] },
          lineStyle: { type: [12, 5, 3, 5], width: 2 },
          data: data['Hybrid']
        }
      ]
    };

    // Display the chart using the configuration items and data just specified.
    myChart.setOption(option);
  }
})
</script>
