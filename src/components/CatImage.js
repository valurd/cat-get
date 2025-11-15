import React, { useEffect, useState } from 'react'
import axios from 'axios'
import styles from './CatImage.module.css'

export default function CatImage() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get(
        'https://api.thecatapi.com/v1/images/search'
      )
      const next = data[0].url ?? ''
      setUrl(next)
    } catch (error) {
      console.error('Не удалось загрузить изображение:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div className={styles.box}>
      <div className={styles.imgWrap}>
        {!loading && url && <img className={styles.img} src={url} alt="cat" />}
        {loading && <span>Загрузка…</span>}
      </div>
      <button className={styles.btn} onClick={load} disabled={loading}>
        {loading ? 'Загрузка…' : 'Ещё'}
      </button>
    </div>
  )
}
