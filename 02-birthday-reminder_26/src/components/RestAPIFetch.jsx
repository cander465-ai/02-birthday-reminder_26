import { useEffect, useState } from 'react'

const RestAPIFetch = () => {
    const [data, setData] = useState([])
    const [error, SetError] = useState(false)
    async function fetchData() {
        try {
            const res =  await fetch('https://api.restful-api.dev/objects')
            if(!res.ok){
                throw new Error(`http ${res.status}`)
            }
            const tempData = await  res.json()
            setData(tempData)
        }catch (error) {
            SetError(error)
        }
    } 
    useEffect(()=>{
        fetchData()
    }, [])

  return (
    <div>
        {data.map((obj, index)=>(
            <p key={index}>{JSON.stringify(obj)}</p>
        ))}
        (error && <p>{error.message}</p>)
     </div>
  ) 
}

export default RestAPIFetch