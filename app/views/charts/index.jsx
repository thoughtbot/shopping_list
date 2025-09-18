import React from 'react'
import { useContent } from '@thoughtbot/superglue'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { combineArrays } from '@javascript/helpers';

export default function ChartsIndex() {
  const { chartData } = useContent()
  const {uv, pv, amt} = chartData
  const data = combineArrays(uv.values, pv.values, amt.values)
  
  return (
      <LineChart
        width={500}
        height={300}
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <Line type="monotone" dataKey="amt" stroke="#c53693ff" />
      </LineChart>
  )
}