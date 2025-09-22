import React, { useEffect, useState } from 'react'

const App = () => {

  const [num,setNum] = useState(12);
  const [type,setType] = useState('linear')
  const [gradients,setGradients] = useState([])
  const [copiedGradient, setCopiedGradient] = useState(null)

  const getHexColorCode = ()=>{
    const rgb = 255*255*255;
    return `#${(Math.floor(Math.random()*rgb)).toString(16).padEnd(6,'0')}`;
  }

  const generateGradient = ()=>{
    const color = []
    for(let i=0;i<num;i++){
      let color1 = getHexColorCode();
      let color2 = getHexColorCode();
      const degree = Math.floor(Math.random()*360);
      const degreeString = `${degree}deg`;
      if(type === 'linear'){
        color.push({
          gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
          css: `background: linear-gradient(${degreeString}, ${color1}, ${color2})`
        });
      }else{
        color.push({
          gradient: `radial-gradient(circle, ${color1}, ${color2})`,
          css: `background: radial-gradient(circle, ${color1}, ${color2})`
        });
      }

    }
    setGradients(color)
  }
  const onCopy = (css, gradient) =>{
    navigator.clipboard.writeText(css);
    setCopiedGradient(gradient);
    alert("CSS Copied to Clipboard")
  }
  useEffect(()=>{
    generateGradient()
  },[num,type])

  return (
  <div className='min-h-screen  py-12' style = {{background : copiedGradient || gradients[0]?.gradient || 'white'}}>
      <div className='w-9/12 mx-auto'>
        <div className='flex justify-between'>
          <h1 className='flex text-3xl font-bold'>
            🎨 Gradient Generator 
          </h1>
          <div className='flex gap-4'>
            <input 
              value={num}
              className='border border-slate-300 bg-white rounded-lg w-[100px] p-2'
              placeholder='12'
              onChange={(e) => setNum(Number(e.target.value))}
            />
            <select value={type} className='border border-slate-300 bg-white rounded-lg w-[100px] p-2' onChange={(e) => setType(e.target.value)}>
              <option value={'linear'}>Linear</option>
              <option value={'radial'}>Radial</option>
            </select>
            <button onClick={generateGradient} className='bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4'>Generate</button>
          </div>
        </div>

        <div className='grid grid-cols-3  gap-4'>
          {
            gradients.map((item,index) =>(
              <div 
                key={index}
                className='h-[180px] rounded-xl relative'
                style={{background : item.gradient}}
              >
              <button onClick={()=>onCopy(item.css, item.gradient)} className='bg-black/50 hover:bg-black text-white absolute bottom-2 right-2 rounded-lg p-2'>Copy</button>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default App