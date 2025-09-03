import React, { useEffect, useState } from 'react'

const Timer = () => {
  const [status, setStatus] = useState(false)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    let interval = null
    if (status) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1)
      }, 1000)
    } else if (!status) {
      clearInterval(interval)
    }
    return () => {
      clearInterval(interval)
    }
  }, [status, seconds])

  const handleClickStart = () => {
    setStatus(true)
  }
  const handleClickStop = () => {
    setStatus(false)
  }
  const handleClickReset = () => {
    setStatus(false)
    setSeconds(0)
  }

  return (
    <div>
      <h2>{seconds}</h2>
      <button onClick={handleClickStart}>Старт</button>
      <button onClick={handleClickStop}>Стоп</button>
      <button onClick={handleClickReset}>Сброс</button>
    </div>
  )
}

export default Timer
