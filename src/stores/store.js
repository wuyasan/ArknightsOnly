import { ref } from 'vue'
import { defineStore } from 'pinia'

const stateDump = ref({})
const currentwindow = ref('info')

// ===============================
// ui related operations
// ===============================

const isTourist = ref(false)

export function setTourist(val) {
  if (val == false) {
    isTourist.value = val
  } else {
    isTourist.value = !isTourist.value
  }
}

const isMobile = ref(false)

export async function setMobile(val) {
  const nextMobileValue = val === false ? false : !isMobile.value

  const stopped = await hardStopBgm()

  if (!stopped) {
    return false
  }

  isMobile.value = nextMobileValue

  if (
    isBrowser &&
    window.parent &&
    window.parent !== window &&
    typeof window.parent.setMobile === 'function'
  ) {
    try {
      const parentStopped = await window.parent.setMobile(isMobile.value)

      if (parentStopped === false) {
        return false
      }
    } catch (err) {
      bgmError.value = err
      console.error(err)
      return false
    }
  }

  return true
}

// inner iframe calls this to set parent iframe
window.setMobile = async (value) => {
  const stopped = await hardStopBgm()

  if (!stopped) {
    return false
  }

  isMobile.value = value
  return true
}

function checkMo() {
  const regex = /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
  return regex.test(navigator.userAgent)
}

isMobile.value = checkMo()

const confirm = ref({
  title: false,
  msg: false,
  resolve: null,
  reject: null,
})

export function setConfirm(title, msg, resolve, reject) {
  const r = () => {
    reject()
    confirm.value = {
      title: false,
      msg: false,
      resolve: null,
      reject: null,
    }
  }

  const a = () => {
    resolve()
    confirm.value = {
      title: false,
      msg: false,
      resolve: null,
      reject: null,
    }
  }

  confirm.value = {
    title,
    msg,
    resolve: a,
    reject: r,
  }
}

const isLoading = ref(false)

export function setLoading() {
  isLoading.value = true
}

export function setunLoading() {
  isLoading.value = false
}

// ===============================
// WebSocket
// ===============================

const isBrowser = typeof window !== 'undefined'

const wsProto = isBrowser && location.protocol === 'https:' ? 'wss' : 'ws'
const wsUrl = isBrowser ? `${wsProto}://${location.host}/ws/` : ''

let ws = null

function sendWsMessage(payload) {
  if (!ws) return

  const msg = JSON.stringify(payload)

  if (ws.readyState === WebSocket.CONNECTING) {
    ws.addEventListener(
      'open',
      () => {
        ws.send(msg)
      },
      { once: true },
    )
  } else if (ws.readyState === WebSocket.OPEN) {
    ws.send(msg)
  }
}

function initNetReg() {
  if (!isBrowser) return

  ws = new WebSocket(wsUrl)

  ws.onopen = function () {
    console.log('connection established')
  }

  ws.onmessage = function (event) {
    let data = JSON.parse(event.data)
    console.log(data)

    let action = data.action

    switch (action) {
      case 'state':
        stateDump.value = data.parameters
        break

      case 'bgm': {
        const p = data.parameters
        const track =
          typeof p === 'string'
            ? p
            : p?.track ?? p?.bgm ?? ''

        setBgm(track)
        break
      }
    }
  }

  ws.onclose = function () {
    console.log('connection closed')
  }
}

if (isBrowser) {
  initNetReg()
}

// ===============================
// Real-time BGM system
// ===============================

const currentBgm = ref('')
const desiredBgm = ref('')
const pendingBgm = ref('')
const bgmStatus = ref('idle')
const bgmError = ref(null)
const bgmVolume = ref(0.9)

const BGM_BASE_PATH = '/public/'
const BGM_EXT = '.wav'

const LOOP_OVERLAP_MS = 0.0

const SCHEDULE_LEAD_MS = 25
const FADE_OUT_MS = 500
const FADE_IN_MS = 8

const LOOP_SCHEDULER_INTERVAL_MS = 100
const LOOP_SCHEDULE_AHEAD_MS = 1000
const SOURCE_CLEANUP_EXTRA_MS = 120

let audioCtx = null
let masterGain = null

let bgmGeneration = 0
let currentGroup = null

const bufferCache = new Map()
const cleanupTimers = new Set()

function clamp01(x) {
  return Math.max(0, Math.min(1, Number(x)))
}

function normalizeBgmTrack(track) {
  return String(track || '').trim()
}

function isSameBgmAlreadyActive(track) {
  return (
    !!track &&
    !!currentGroup &&
    !currentGroup.isStopping &&
    currentGroup.track === track &&
    currentBgm.value === track
  )
}

function buildBgmSrc(track, kind) {
  return `${BGM_BASE_PATH}${track}_${kind}${BGM_EXT}`
}

function ensureAudioContext() {
  if (!isBrowser) return null
  if (audioCtx) return audioCtx

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext

  if (!AudioContextClass) {
    throw new Error('Web Audio API is not supported in this browser.')
  }

  audioCtx = new AudioContextClass({
    latencyHint: 'interactive',
  })

  masterGain = audioCtx.createGain()
  masterGain.gain.value = clamp01(bgmVolume.value)
  masterGain.connect(audioCtx.destination)

  return audioCtx
}

async function unlockAudio() {
  try {
    const ctx = ensureAudioContext()
    if (!ctx) return false

    if (ctx.state === 'suspended') {
      await ctx.resume()
    }

    const buffer = ctx.createBuffer(1, 1, ctx.sampleRate)
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.connect(masterGain)
    source.start()

    bgmStatus.value = 'unlocked'

    if (desiredBgm.value) {
      await setBgm(desiredBgm.value)
    }

    return true
  } catch (err) {
    bgmError.value = err
    bgmStatus.value = 'unlock-error'
    console.error(err)
    return false
  }
}

async function loadBgmBuffer(track, kind) {
  const src = buildBgmSrc(track, kind)

  if (bufferCache.has(src)) {
    return await bufferCache.get(src)
  }

  const promise = (async function () {
    const ctx = ensureAudioContext()
    if (!ctx) throw new Error('No AudioContext available.')

    const res = await fetch(src)

    if (!res.ok) {
      throw new Error(`Failed to fetch ${src}: HTTP ${res.status}`)
    }

    const arrayBuffer = await res.arrayBuffer()
    return await ctx.decodeAudioData(arrayBuffer)
  })()

  bufferCache.set(src, promise)

  try {
    return await promise
  } catch (err) {
    bufferCache.delete(src)
    throw err
  }
}

async function loadBgmPair(track) {
  if (!track) {
    throw new Error('Cannot load empty BGM track.')
  }

  const [introBuffer, loopBuffer] = await Promise.all([
    loadBgmBuffer(track, 'intro'),
    loadBgmBuffer(track, 'loop'),
  ])

  if (!introBuffer) {
    throw new Error(`Missing decoded intro buffer for ${track}.`)
  }

  if (!loopBuffer) {
    throw new Error(`Missing decoded loop buffer for ${track}.`)
  }

  return {
    introBuffer,
    loopBuffer,
  }
}

async function preloadBgm(track) {
  track = normalizeBgmTrack(track)
  if (!track) return false

  try {
    ensureAudioContext()
    await loadBgmPair(track)
    return true
  } catch (err) {
    bgmError.value = err
    console.error(err)
    return false
  }
}

function registerTimer(fn, delayMs) {
  const timer = setTimeout(() => {
    cleanupTimers.delete(timer)
    fn()
  }, Math.max(0, delayMs))

  cleanupTimers.add(timer)
  return timer
}

function clearTimer(timer) {
  if (timer !== null && timer !== undefined) {
    clearTimeout(timer)
    cleanupTimers.delete(timer)
  }
}

function addGroupTimer(group, fn, delayMs) {
  const timer = registerTimer(fn, delayMs)

  if (group && group.timers) {
    group.timers.push(timer)
  }

  return timer
}

function createGroupGain(initialValue = 1) {
  const ctx = ensureAudioContext()

  const gain = ctx.createGain()
  gain.gain.value = initialValue
  gain.connect(masterGain)

  return gain
}

function createSource(buffer, destination) {
  const ctx = ensureAudioContext()

  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = false
  source.connect(destination)

  return source
}

function stopSourceSafely(source, when = 0) {
  if (!source) return true

  try {
    source.stop(when)
    return true
  } catch {
    // Already stopped, not started, or already scheduled to stop.
    return true
  }
}

function disconnectSourceSafely(source) {
  if (!source) return true

  try {
    source.disconnect()
    return true
  } catch {
    // Already disconnected.
    return true
  }
}

function cleanupLoopSource(group, source) {
  if (!group || !source) return

  if (group.loopSources) {
    group.loopSources.delete(source)
  }

  disconnectSourceSafely(source)
}

function scheduleSourceCleanup(group, source, sourceNaturalEndAt) {
  if (!group || !source || !audioCtx) return

  const delayMs =
    Math.max(0, sourceNaturalEndAt - audioCtx.currentTime) * 1000 +
    SOURCE_CLEANUP_EXTRA_MS

  addGroupTimer(group, () => {
    cleanupLoopSource(group, source)
  }, delayMs)
}

function scheduleOneLoopCopy(group, startAt) {
  if (!group || group.isStopping) return
  if (!audioCtx) return

  const source = createSource(group.loopBuffer, group.gain)
  group.loopSources.add(source)

  try {
    source.start(startAt)
  } catch (err) {
    cleanupLoopSource(group, source)
    console.error(err)
    return
  }

  const naturalEndAt = startAt + group.loopBuffer.duration

  source.onended = () => {
    cleanupLoopSource(group, source)
  }

  scheduleSourceCleanup(group, source, naturalEndAt)
}

function runLoopScheduler(group, myGeneration) {
  if (!group || group.isStopping) return
  if (myGeneration !== bgmGeneration) return
  if (group !== currentGroup) return

  const ctx = ensureAudioContext()
  if (!ctx) return

  const scheduleAheadSec = Math.max(0.05, LOOP_SCHEDULE_AHEAD_MS / 1000)
  const horizon = ctx.currentTime + scheduleAheadSec

  while (group.nextLoopStartAt <= horizon) {
    scheduleOneLoopCopy(group, group.nextLoopStartAt)
    group.nextLoopStartAt += group.loopPeriodSec
  }

  group.schedulerTimer = addGroupTimer(group, () => {
    runLoopScheduler(group, myGeneration)
  }, LOOP_SCHEDULER_INTERVAL_MS)
}

function fadeOutAndStopGroup(group, fadeMs = FADE_OUT_MS) {
  return new Promise((resolve) => {
    if (!group || !audioCtx) {
      resolve(true)
      return
    }

    group.isStopping = true

    const ctx = audioCtx
    const now = ctx.currentTime
    const fadeSec = Math.max(0, fadeMs / 1000)
    const stopAt = now + fadeSec + 0.03

    for (const timer of group.timers || []) {
      clearTimer(timer)
    }

    group.timers = []

    try {
      const param = group.gain.gain

      if (typeof param.cancelAndHoldAtTime === 'function') {
        param.cancelAndHoldAtTime(now)
      } else {
        param.cancelScheduledValues(now)
        param.setValueAtTime(param.value, now)
      }

      if (fadeSec <= 0) {
        param.setValueAtTime(0, now)
      } else {
        param.linearRampToValueAtTime(0, now + fadeSec)
      }
    } catch {
      // Ignore fade scheduling issues during rapid switching.
    }

    stopSourceSafely(group.introSource, stopAt)

    for (const source of group.loopSources || []) {
      stopSourceSafely(source, stopAt)
    }

    registerTimer(() => {
      disconnectSourceSafely(group.introSource)

      for (const source of group.loopSources || []) {
        disconnectSourceSafely(source)
      }

      if (group.loopSources) {
        group.loopSources.clear()
      }

      try {
        group.gain.disconnect()
      } catch {
        // Already disconnected.
      }

      resolve(true)
    }, fadeMs + 120)
  })
}

function createScheduledBgmGroup(track, introBuffer, loopBuffer, myGeneration) {
  const ctx = ensureAudioContext()
  const now = ctx.currentTime

  const groupGain = createGroupGain(0)
  const introSource = createSource(introBuffer, groupGain)

  const startAt = now + Math.max(0, SCHEDULE_LEAD_MS / 1000)
  const overlapSec = Math.max(0, LOOP_OVERLAP_MS / 1000)

  const firstLoopStartAt =
    startAt + Math.max(0, introBuffer.duration - overlapSec)

  const loopPeriodSec =
    Math.max(0.001, loopBuffer.duration - overlapSec)

  const fadeInSec = Math.max(0, FADE_IN_MS / 1000)

  const group = {
    track,
    generation: myGeneration,

    gain: groupGain,
    introSource,

    loopBuffer,
    loopSources: new Set(),

    startedAt: startAt,
    firstLoopStartedAt: firstLoopStartAt,
    nextLoopStartAt: firstLoopStartAt,
    loopPeriodSec,

    timers: [],
    schedulerTimer: null,
    isStopping: false,
  }

  try {
    const param = groupGain.gain

    param.cancelScheduledValues(now)
    param.setValueAtTime(0, startAt)

    if (fadeInSec <= 0) {
      param.setValueAtTime(1, startAt)
    } else {
      param.linearRampToValueAtTime(1, startAt + fadeInSec)
    }

    introSource.start(startAt)
  } catch (err) {
    bgmError.value = err
    bgmStatus.value = 'play-error'
    console.error(err)

    try {
      groupGain.disconnect()
    } catch {
      // Ignore.
    }

    return null
  }

  const introNaturalEndAt = startAt + introBuffer.duration

  introSource.onended = () => {
    disconnectSourceSafely(introSource)
  }

  addGroupTimer(
    group,
    () => {
      disconnectSourceSafely(introSource)
    },
    Math.max(0, introNaturalEndAt - ctx.currentTime) * 1000 +
      SOURCE_CLEANUP_EXTRA_MS,
  )

  addGroupTimer(
    group,
    () => {
      if (myGeneration !== bgmGeneration) return
      if (group !== currentGroup) return

      bgmStatus.value = 'loop'
    },
    Math.max(0, firstLoopStartAt - ctx.currentTime) * 1000,
  )

  return group
}

async function setBgm(track) {
  track = normalizeBgmTrack(track)

  desiredBgm.value = track

  if (!isBrowser) return false

  /**
   * Important:
   * If this exact BGM is already active, do nothing.
   *
   * This prevents repeated calls like setBgm('indust') from restarting
   * the intro, rebuilding the loop scheduler, or fading the same track
   * out and back in.
   */
  if (isSameBgmAlreadyActive(track)) {
    return true
  }

  /**
   * Also ignore duplicate requests while the same BGM is already loading.
   * This helps when startAudio() or server bgm messages fire more than once
   * very close together.
   */
  if (track && pendingBgm.value === track) {
    return true
  }

  const myGeneration = ++bgmGeneration

  let ctx

  try {
    ctx = ensureAudioContext()
  } catch (err) {
    bgmError.value = err
    bgmStatus.value = 'audio-context-error'
    console.error(err)
    return false
  }

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume()
    } catch {
      // Browser probably wants user gesture.
    }

    if (ctx.state === 'suspended') {
      bgmStatus.value = 'need-user-interaction'
      return false
    }
  }

  if (!track) {
    pendingBgm.value = ''

    const oldGroup = currentGroup
    currentGroup = null
    currentBgm.value = ''
    bgmStatus.value = 'stopping'

    const stopped = oldGroup
      ? await fadeOutAndStopGroup(oldGroup, FADE_OUT_MS)
      : true

    if (myGeneration === bgmGeneration && !currentGroup) {
      bgmStatus.value = stopped ? 'stopped' : 'stop-error'
    }

    return stopped
  }

  pendingBgm.value = track
  bgmStatus.value = 'loading-intro-and-loop'
  bgmError.value = null

  let introBuffer
  let loopBuffer

  try {
    ;({ introBuffer, loopBuffer } = await loadBgmPair(track))
  } catch (err) {
    if (myGeneration !== bgmGeneration) return false

    if (pendingBgm.value === track) {
      pendingBgm.value = ''
    }

    bgmError.value = err
    bgmStatus.value = 'load-error'
    console.error(err)
    return false
  }

  if (myGeneration !== bgmGeneration) {
    if (pendingBgm.value === track) {
      pendingBgm.value = ''
    }

    return false
  }

  /**
   * Check again after async loading.
   * Another call may have already made the same track active.
   */
  if (isSameBgmAlreadyActive(track)) {
    if (pendingBgm.value === track) {
      pendingBgm.value = ''
    }

    return true
  }

  bgmStatus.value = 'starting'

  const oldGroup = currentGroup

  const newGroup = createScheduledBgmGroup(
    track,
    introBuffer,
    loopBuffer,
    myGeneration,
  )

  if (!newGroup) {
    if (pendingBgm.value === track) {
      pendingBgm.value = ''
    }

    return false
  }

  currentGroup = newGroup
  currentBgm.value = track
  pendingBgm.value = ''
  bgmStatus.value = 'intro'

  if (oldGroup) {
    fadeOutAndStopGroup(oldGroup, FADE_OUT_MS)
  }

  runLoopScheduler(newGroup, myGeneration)

  return true
}

async function stopBgm() {
  return await setBgm('')
}

async function hardStopBgm() {
  try {
    bgmGeneration += 1

    pendingBgm.value = ''

    if (currentGroup) {
      currentGroup.isStopping = true

      for (const timer of currentGroup.timers || []) {
        clearTimer(timer)
      }

      currentGroup.timers = []

      stopSourceSafely(currentGroup.introSource, 0)
      disconnectSourceSafely(currentGroup.introSource)

      for (const source of currentGroup.loopSources || []) {
        stopSourceSafely(source, 0)
        disconnectSourceSafely(source)
      }

      if (currentGroup.loopSources) {
        currentGroup.loopSources.clear()
      }

      try {
        currentGroup.gain.disconnect()
      } catch {
        // Already disconnected.
      }

      currentGroup = null
    }

    currentBgm.value = ''
    desiredBgm.value = ''
    bgmStatus.value = 'hard-stopped'

    return true
  } catch (err) {
    bgmError.value = err
    bgmStatus.value = 'hard-stop-error'
    console.error(err)
    return false
  }
}

function setBgmVolume(v) {
  bgmVolume.value = clamp01(v)

  if (!audioCtx || !masterGain) return

  const now = audioCtx.currentTime
  masterGain.gain.cancelScheduledValues(now)
  masterGain.gain.setTargetAtTime(bgmVolume.value, now, 0.015)
}

function clearBgmCache() {
  bufferCache.clear()
}

// ===============================
// Original actions
// ===============================

function login(username, password) {
  sendWsMessage({
    action: 'login',
    parameters: {
      username,
      password,
    },
  })
}

function setWindow(cur) {
  currentwindow.value = cur
}

// Optional Vite HMR cleanup.
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    hardStopBgm()

    for (const timer of cleanupTimers) {
      clearTimeout(timer)
    }

    cleanupTimers.clear()

    if (audioCtx) {
      audioCtx.close()
      audioCtx = null
    }

    if (ws) {
      ws.close()
      ws = null
    }
  })
}

// ===============================
// Store
// ===============================

export const useUserStore = defineStore('user', () => {
  return {
    isMobile,
    setMobile,

    // original state
    stateDump,
    currentwindow,
    isLoading,
    setLoading,
    setunLoading,
    isTourist,
    setTourist,
    confirm,
    setConfirm,

    // original actions
    login,
    setWindow,

    // BGM state
    currentBgm,
    desiredBgm,
    pendingBgm,
    bgmStatus,
    bgmError,
    bgmVolume,

    // BGM actions
    unlockAudio,
    setBgm,
    stopBgm,
    hardStopBgm,
    preloadBgm,
    setBgmVolume,
    clearBgmCache,
  }
})