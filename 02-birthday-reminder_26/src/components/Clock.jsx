import{ useState, useEffect} from 'react'

const Clock = () => {
    const [time, setTime] = useState(new Date())

    useEffect(() =>{
        const id = setInterval(() =>{
            setTime(new Date())
        }, 1000)
        return () => {
            clearInterval(id)
        }
    }, [])
    // Repeats once after the page renders
    /**
     * What Happens in Order:
     * 1. React calls your components function (render)
     * 2. React updates the page (the DOM)
     * 3. The browser paints the screen, so the user sees it 
     * 4. React runs your effects setup
     * 
     * After that every time the componet re-renders React checks the dependency array. If something in it has changed. React runs the old cleanup and the new setup. If nothing changed, it skips the effect. When the comonent leaves the screen(unmounts component) React turns the cleanup one last Time.
     */

    return (
        <>
        <h1>{time.toLocaleTimeString()}</h1>
        <h1>{time.toLocaleDateString()}</h1>
        </>
    )
}

export default Clock;