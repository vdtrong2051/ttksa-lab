import { useState, useMemo } from 'react'
import { initialConfig } from '../model/constants'
import { createProfile, metrics, measure } from '../model/physics'
import type { YoungConfig, Observation } from '../model/types'

export function useYoungInterferenceController() {
  const [cfg,setCfg] = useState<YoungConfig>(initialConfig)
  const [probe,setProbe] = useState(0)
  const [first,setFirst] = useState<number|null>(null)
  const [second,setSecond] = useState<number|null>(null)
  const [intervals,setIntervals] = useState(1)
  const [channel,setChannel] = useState(0)
  const [rows,setRows] = useState<Observation[]>([])
  const [message,setMessage] = useState('Bật nguồn sáng để bắt đầu.')
  const [selected,setSelected] = useState<Record<number,number>>({})
  const [submitted,setSubmitted] = useState(false)
  const [viewResetCount,setViewResetCount] = useState(0)
  const optics = useMemo(() => metrics(cfg),[cfg])
  const profile = useMemo(() => createProfile(cfg),[cfg])
  function clearMarks() { setFirst(null); setSecond(null); setIntervals(1) }
  function patch(p: Partial<YoungConfig>) {
    setCfg(prev=>({...prev,...p}))
    if (Object.keys(p).some(key=>key!=='showMarkers')) {
      clearMarks(); setProbe(0); setChannel(0)
      setMessage('Điều kiện đã đổi. Chọn lại hai vân sáng để đo.')
    }
  }
  function record() {
    if(first===null || second===null) return
    const row=measure(cfg,first,second,intervals,channel)
    if(!row) {setMessage('Chưa thể ghi. Kiểm tra hai vị trí và số khoảng vân.');return}
    if(rows.length>=20){setMessage('Bảng đã đủ 20 phép đo. Xuất báo cáo trước khi xóa.');return}
    setRows(prev=>[...prev,row]);clearMarks()
    setMessage('Đã ghi kết quả. Có thể đo lại hoặc đổi điều kiện.')
  }
  function resetSession() {
    setCfg(initialConfig);setProbe(0);clearMarks();setChannel(0);setRows([])
    setSelected({});setSubmitted(false);setMessage('Bật nguồn sáng để bắt đầu.')
    setViewResetCount(n=>n+1)
  }
  return {
    cfg,patch,optics,profile,probe,setProbe,first,second,setFirst,setSecond,
    intervals,setIntervals,channel,setChannel,rows,record,clearMarks,
    clearRows:()=>setRows([]),message,selected,setSelected,submitted,setSubmitted,
    viewResetCount,resetView:()=>setViewResetCount(n=>n+1),resetSession,
    togglePower:()=>patch({isPowerOn:!cfg.isPowerOn}),
  }
}
export type YoungInterferenceController = ReturnType<typeof useYoungInterferenceController>
