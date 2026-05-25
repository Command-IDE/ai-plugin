import React from 'react'
import type { Plugin, PluginTabProps } from '@cmdide/plugin-sdk'

const STORAGE_KEY = 'ai-plugin:chat-manager'
const DEFAULT_BASE_URL = 'http://localhost:11434'
const DEFAULT_TITLE = 'New chat'

const CSS = `
.ai-manager{height:100%;padding:16px;background:
  radial-gradient(circle at top left, rgba(255,191,105,.08), transparent 26%),
  radial-gradient(circle at top right, rgba(109,211,182,.10), transparent 30%),
  linear-gradient(180deg, rgba(13,18,26,.98), rgba(16,21,29,.98));
  color:#e8eef6;font-family:'Cascadia Code','Fira Code','JetBrains Mono',monospace}
.ai-manager *{box-sizing:border-box}
.ai-manager__shell{display:flex;height:100%;min-height:0;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:
  linear-gradient(180deg, rgba(20,27,37,.96), rgba(11,17,24,.98));
  box-shadow:0 24px 70px rgba(0,0,0,.28)}
.ai-manager__sidebar{width:310px;min-width:310px;display:flex;flex-direction:column;border-right:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg, rgba(20,29,40,.97), rgba(10,16,23,.98))}
.ai-manager__main{flex:1;min-width:0;display:flex;flex-direction:column}
.ai-manager__topbar{padding:18px 18px 14px;border-bottom:1px solid rgba(255,255,255,.08)}
.ai-manager__eyebrow{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px}
.ai-manager__title-wrap{display:flex;flex-direction:column;gap:4px}
.ai-manager__eyebrow-label{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:rgba(232,238,246,.54)}
.ai-manager__title{font-size:18px;font-weight:700;line-height:1.1}
.ai-manager__subtitle{font-size:11px;line-height:1.5;color:rgba(232,238,246,.66);max-width:220px}
.ai-manager__status{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:7px 11px;font-size:11px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04)}
.ai-manager__status-dot{width:8px;height:8px;border-radius:999px;background:#8a95a5;box-shadow:0 0 0 4px rgba(138,149,165,.12)}
.ai-manager__status--online .ai-manager__status-dot{background:#6dd3b6;box-shadow:0 0 0 4px rgba(109,211,182,.15)}
.ai-manager__status--offline .ai-manager__status-dot{background:#ff8e6e;box-shadow:0 0 0 4px rgba(255,142,110,.14)}
.ai-manager__controls{display:grid;gap:12px}
.ai-manager__field{display:flex;flex-direction:column;gap:7px}
.ai-manager__field-row{display:flex;gap:10px;align-items:center}
.ai-manager__label{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(232,238,246,.56)}
.ai-manager__input,.ai-manager__textarea,.ai-manager__button{font:inherit}
.ai-manager__input,.ai-manager__textarea,.ai-manager__readout{width:100%;border-radius:12px;border:1px solid rgba(255,255,255,.10);background:rgba(7,13,20,.72);color:#ecf3fb;padding:11px 12px;outline:none;transition:border-color .18s ease,box-shadow .18s ease,background .18s ease}
.ai-manager__readout{min-height:44px;display:flex;align-items:center}
.ai-manager__input:focus,.ai-manager__textarea:focus{border-color:rgba(109,211,182,.7);box-shadow:0 0 0 3px rgba(109,211,182,.12);background:rgba(9,16,23,.92)}
.ai-manager__textarea{resize:none;line-height:1.55}
.ai-manager__button{border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.05);color:#eff5fd;padding:10px 12px;border-radius:12px;cursor:pointer;transition:transform .16s ease,background .16s ease,border-color .16s ease,color .16s ease}
.ai-manager__button:hover{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.18)}
.ai-manager__button:disabled{opacity:.45;cursor:not-allowed;transform:none}
.ai-manager__button--primary{background:linear-gradient(135deg, rgba(109,211,182,.22), rgba(255,191,105,.18));border-color:rgba(109,211,182,.38)}
.ai-manager__button--ghost{background:transparent}
.ai-manager__button--danger:hover{border-color:rgba(255,142,110,.35);color:#ffb8a6;background:rgba(255,142,110,.10)}
.ai-manager__button-row{display:flex;gap:10px;flex-wrap:wrap}
.ai-manager__hint{font-size:11px;line-height:1.5;color:rgba(232,238,246,.58)}
.ai-manager__error{font-size:11px;line-height:1.5;color:#ffb8a6;background:rgba(255,142,110,.11);border:1px solid rgba(255,142,110,.2);padding:10px 11px;border-radius:12px}
.ai-manager__models{padding:0 18px 14px;border-bottom:1px solid rgba(255,255,255,.06)}
.ai-manager__chips{display:flex;gap:8px;flex-wrap:wrap}
.ai-manager__chip{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:6px 10px;font-size:11px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:rgba(236,243,251,.88)}
.ai-manager__chip--active{border-color:rgba(109,211,182,.34);background:rgba(109,211,182,.12)}
.ai-manager__chat-list{flex:1;overflow:auto;padding:14px 14px 18px}
.ai-manager__chat-list-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
.ai-manager__chat-list-title{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(232,238,246,.54)}
.ai-manager__chat-list-empty{padding:18px 14px;border-radius:16px;border:1px dashed rgba(255,255,255,.12);background:rgba(255,255,255,.03);font-size:12px;line-height:1.6;color:rgba(232,238,246,.62)}
.ai-manager__chat-item{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;border:none;padding:14px;border-radius:16px;background:rgba(255,255,255,.03);color:inherit;margin-bottom:10px;cursor:pointer;transition:transform .16s ease,background .16s ease,border-color .16s ease;position:relative;border:1px solid transparent}
.ai-manager__chat-item:hover{background:rgba(255,255,255,.06);transform:translateY(-1px)}
.ai-manager__chat-item--active{background:linear-gradient(135deg, rgba(109,211,182,.14), rgba(255,191,105,.08));border-color:rgba(109,211,182,.25)}
.ai-manager__chat-item-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.ai-manager__chat-item-title{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ai-manager__chat-item-meta{display:flex;gap:8px;flex-wrap:wrap;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:rgba(232,238,246,.48)}
.ai-manager__chat-item-preview{font-size:11px;line-height:1.5;color:rgba(232,238,246,.62);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ai-manager__chat-item-delete{padding:8px 9px;min-width:auto}
.ai-manager__main-header{padding:20px 22px 16px;border-bottom:1px solid rgba(255,255,255,.08);display:grid;gap:16px;background:linear-gradient(180deg, rgba(20,29,40,.55), rgba(20,29,40,0))}
.ai-manager__main-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.ai-manager__main-title-wrap{display:flex;flex-direction:column;gap:7px;min-width:280px;flex:1}
.ai-manager__main-title{font-size:22px;font-weight:700;line-height:1.2;padding:12px 14px;background:rgba(255,255,255,.03);border-radius:14px;border:1px solid rgba(255,255,255,.08)}
.ai-manager__main-meta{display:flex;gap:8px;flex-wrap:wrap}
.ai-manager__pill{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border-radius:999px;font-size:11px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:rgba(236,243,251,.84)}
.ai-manager__pill strong{font-weight:700;color:#fff}
.ai-manager__main-actions{display:flex;gap:10px;flex-wrap:wrap}
.ai-manager__settings-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.ai-manager__messages{flex:1;min-height:0;overflow:auto;padding:20px 22px 18px}
.ai-manager__empty{max-width:860px;margin:0 auto;padding:22px 8px;display:grid;gap:18px}
.ai-manager__empty-card{padding:22px;border-radius:22px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.02))}
.ai-manager__empty-title{font-size:24px;font-weight:700;line-height:1.2;margin-bottom:10px}
.ai-manager__empty-text{font-size:13px;line-height:1.7;color:rgba(232,238,246,.68)}
.ai-manager__empty-list{margin:14px 0 0;padding-left:18px;color:rgba(232,238,246,.7);font-size:13px;line-height:1.7}
.ai-manager__stream{display:grid;gap:16px;max-width:980px;margin:0 auto}
.ai-manager__message{display:flex;gap:14px;align-items:flex-start}
.ai-manager__message--user{justify-content:flex-end}
.ai-manager__avatar{width:34px;height:34px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;letter-spacing:.08em;flex:0 0 auto;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.ai-manager__message--assistant .ai-manager__avatar{background:rgba(109,211,182,.14);border-color:rgba(109,211,182,.18);color:#b9f5e1}
.ai-manager__message--user .ai-manager__avatar{background:rgba(255,191,105,.16);border-color:rgba(255,191,105,.18);color:#ffe0b3;order:2}
.ai-manager__bubble{max-width:min(82ch,100%);padding:15px 16px;border-radius:20px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);box-shadow:0 14px 28px rgba(0,0,0,.18)}
.ai-manager__message--user .ai-manager__bubble{background:linear-gradient(135deg, rgba(255,191,105,.16), rgba(255,191,105,.08));border-color:rgba(255,191,105,.18)}
.ai-manager__message--error .ai-manager__bubble{border-color:rgba(255,142,110,.22);background:rgba(255,142,110,.08)}
.ai-manager__bubble-meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(232,238,246,.48)}
.ai-manager__bubble-content{font-size:13px;line-height:1.7;white-space:pre-wrap;word-break:break-word}
.ai-manager__thinking{margin-top:12px;padding:12px 13px;border-radius:14px;border:1px solid rgba(109,211,182,.18);background:rgba(109,211,182,.08)}
.ai-manager__thinking-title{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#b9f5e1;margin-bottom:6px}
.ai-manager__thinking-body{font-size:12px;line-height:1.6;color:rgba(232,238,246,.75);white-space:pre-wrap}
.ai-manager__code{margin-top:12px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.10);background:rgba(7,12,18,.9)}
.ai-manager__code-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03)}
.ai-manager__code-lang{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(232,238,246,.56)}
.ai-manager__code-pre{margin:0;padding:14px 16px;overflow:auto;font-size:12px;line-height:1.6;color:#dce7f7}
.ai-manager__composer{padding:16px 22px 22px;border-top:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg, rgba(11,18,27,.4), rgba(11,18,27,.92))}
.ai-manager__composer-box{max-width:980px;margin:0 auto;padding:14px;border-radius:24px;border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.03);box-shadow:0 18px 40px rgba(0,0,0,.18)}
.ai-manager__composer-row{display:flex;align-items:flex-end;gap:12px}
.ai-manager__composer-input{min-height:92px;border:none;background:transparent;padding:6px 8px;color:#eef5fd;outline:none;resize:none;line-height:1.65;width:100%}
.ai-manager__composer-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:10px}
.ai-manager__composer-meta{display:flex;gap:8px;flex-wrap:wrap;font-size:11px;color:rgba(232,238,246,.58)}
.ai-manager__kbd{display:inline-flex;align-items:center;justify-content:center;padding:3px 7px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);font-size:10px;letter-spacing:.08em;text-transform:uppercase}
.ai-manager__send{min-width:120px}
.ai-manager__spinner{display:inline-flex;align-items:center;gap:8px}
.ai-manager__spinner::before{content:'';width:11px;height:11px;border-radius:999px;border:2px solid rgba(255,255,255,.18);border-top-color:#6dd3b6;animation:ai-manager-spin .8s linear infinite}
.ai-manager__footer-note{font-size:11px;color:rgba(232,238,246,.52)}
@keyframes ai-manager-spin{to{transform:rotate(360deg)}}
@media (max-width:1080px){
  .ai-manager{padding:10px}
  .ai-manager__shell{flex-direction:column}
  .ai-manager__sidebar{width:100%;min-width:0;border-right:none;border-bottom:1px solid rgba(255,255,255,.08);max-height:52%}
  .ai-manager__chat-list{max-height:260px}
  .ai-manager__main-title-wrap{min-width:0}
}
`

let stylesInjected = false

type MessageRole = 'user' | 'assistant'
type StatusState = 'idle' | 'loading' | 'online' | 'offline'

interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  thinking?: string
  createdAt: string
  error?: boolean
}

interface ChatSession {
  id: string
  title: string
  model: string
  systemPrompt: string
  draft: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

interface PersistedState {
  baseUrl: string
  defaultModel: string
  selectedChatId: string | null
  chats: ChatSession[]
}

interface OllamaModel {
  name: string
  size?: number
  details?: {
    parameter_size?: string
    quantization_level?: string
  }
}

interface OllamaResponseMessage {
  content?: string
  thinking?: string
}

interface AiChatManagerState {
  data: PersistedState
  baseUrlDraft: string
  models: OllamaModel[]
  runningModels: string[]
  connectionState: StatusState
  modelsError: string
  sendingChatId: string | null
  showSystemPrompt: boolean
}

function injectStyles() {
  if (stylesInjected || typeof document === 'undefined') return
  stylesInjected = true
  const styleEl = document.createElement('style')
  styleEl.textContent = CSS
  document.head.appendChild(styleEl)
}

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function nowIso() {
  return new Date().toISOString()
}

function normalizeBaseUrl(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return DEFAULT_BASE_URL
  return trimmed.replace(/\/+$/, '')
}

function deriveTitle(text: string) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return DEFAULT_TITLE
  return clean.length > 42 ? `${clean.slice(0, 39)}...` : clean
}

function createChat(model = ''): ChatSession {
  const stamp = nowIso()
  return {
    id: createId(),
    title: DEFAULT_TITLE,
    model,
    systemPrompt: '',
    draft: '',
    messages: [],
    createdAt: stamp,
    updatedAt: stamp,
  }
}

function sanitizeMessage(input: any): ChatMessage | null {
  if (!input || (input.role !== 'user' && input.role !== 'assistant')) return null
  return {
    id: typeof input.id === 'string' ? input.id : createId(),
    role: input.role,
    content: typeof input.content === 'string' ? input.content : '',
    thinking: typeof input.thinking === 'string' ? input.thinking : undefined,
    createdAt: typeof input.createdAt === 'string' ? input.createdAt : nowIso(),
    error: Boolean(input.error),
  }
}

function sanitizeChat(input: any, fallbackModel: string): ChatSession | null {
  if (!input || typeof input !== 'object') return null
  const createdAt = typeof input.createdAt === 'string' ? input.createdAt : nowIso()
  const updatedAt = typeof input.updatedAt === 'string' ? input.updatedAt : createdAt
  const messages = Array.isArray(input.messages)
    ? input.messages.map(sanitizeMessage).filter(Boolean) as ChatMessage[]
    : []
  return {
    id: typeof input.id === 'string' ? input.id : createId(),
    title: typeof input.title === 'string' && input.title.trim() ? input.title : DEFAULT_TITLE,
    model: typeof input.model === 'string' ? input.model : fallbackModel,
    systemPrompt: typeof input.systemPrompt === 'string' ? input.systemPrompt : '',
    draft: typeof input.draft === 'string' ? input.draft : '',
    messages,
    createdAt,
    updatedAt,
  }
}

function ensureStateShape(input?: Partial<PersistedState> | null): PersistedState {
  const baseUrl = normalizeBaseUrl(input?.baseUrl ?? DEFAULT_BASE_URL)
  const defaultModel = typeof input?.defaultModel === 'string' ? input.defaultModel : ''
  const chats = Array.isArray(input?.chats)
    ? input.chats.map(chat => sanitizeChat(chat, defaultModel)).filter(Boolean) as ChatSession[]
    : []
  const nextChats = chats.length > 0 ? chats : [createChat(defaultModel)]
  const selectedChatId = nextChats.some(chat => chat.id === input?.selectedChatId)
    ? input?.selectedChatId ?? nextChats[0].id
    : nextChats[0].id
  return {
    baseUrl,
    defaultModel,
    selectedChatId,
    chats: nextChats,
  }
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return ensureStateShape(raw ? JSON.parse(raw) : null)
  } catch {
    return ensureStateShape(null)
  }
}

function saveState(state: PersistedState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function formatRelative(value: string) {
  const time = new Date(value).getTime()
  if (!Number.isFinite(time)) return 'just now'
  const deltaMinutes = Math.round((Date.now() - time) / 60000)
  if (deltaMinutes <= 1) return 'just now'
  if (deltaMinutes < 60) return `${deltaMinutes}m ago`
  const deltaHours = Math.round(deltaMinutes / 60)
  if (deltaHours < 24) return `${deltaHours}h ago`
  const deltaDays = Math.round(deltaHours / 24)
  return `${deltaDays}d ago`
}

function formatBytes(bytes?: number) {
  if (!bytes || !Number.isFinite(bytes)) return ''
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let value = bytes
  let index = 0
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024
    index += 1
  }
  return `${value >= 10 || index === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[index]}`
}

function getChatPreview(chat: ChatSession) {
  const lastMessage = [...chat.messages].reverse().find(message => message.content.trim())
  if (lastMessage) return lastMessage.content
  if (chat.draft.trim()) return chat.draft.trim()
  return 'No messages yet'
}

function renderMessageContent(text: string, onRun?: (code: string) => void) {
  const matches = [...text.matchAll(/```([\w-]*)\n?([\s\S]*?)```/g)]
  if (matches.length === 0) return text

  const parts: React.ReactNode[] = []
  let cursor = 0
  let key = 0

  for (const match of matches) {
    const index = match.index ?? 0
    if (index > cursor) {
      parts.push(<span key={`text-${key++}`}>{text.slice(cursor, index)}</span>)
    }
    const language = match[1]?.trim() || 'code'
    const code = match[2]?.trim() ?? ''
    parts.push(
      <div key={`code-${key++}`} className="ai-manager__code">
        <div className="ai-manager__code-top">
          <span className="ai-manager__code-lang">{language}</span>
          {onRun && code && (
            <button className="ai-manager__button ai-manager__button--ghost" onClick={() => onRun(code)}>
              Run in terminal
            </button>
          )}
        </div>
        <pre className="ai-manager__code-pre">{code}</pre>
      </div>
    )
    cursor = index + match[0].length
  }

  if (cursor < text.length) {
    parts.push(<span key={`text-${key++}`}>{text.slice(cursor)}</span>)
  }

  return parts
}

async function readJson(url: string, init?: RequestInit) {
  const response = await fetch(url, init)
  if (!response.ok) {
    let detail = ''
    try {
      const data = await response.json()
      detail = data?.error ?? data?.message ?? ''
    } catch {
      try {
        detail = await response.text()
      } catch {
        detail = ''
      }
    }
    throw new Error(`HTTP ${response.status}${detail ? `: ${detail}` : ''}`)
  }
  return response.json()
}

class AiChatManagerTab extends React.Component<PluginTabProps, AiChatManagerState> {
  private bottomRef = React.createRef<HTMLDivElement>()
  private abortController: AbortController | null = null

  constructor(props: PluginTabProps) {
    super(props)
    injectStyles()
    const data = loadState()
    const activeChat = data.chats.find(chat => chat.id === data.selectedChatId) ?? data.chats[0]
    this.state = {
      data,
      baseUrlDraft: data.baseUrl,
      models: [],
      runningModels: [],
      connectionState: 'idle',
      modelsError: '',
      sendingChatId: null,
      showSystemPrompt: Boolean(activeChat?.systemPrompt),
    }
  }

  componentDidMount() {
    this.refreshModels(this.state.data.baseUrl).catch(() => {})
  }

  componentDidUpdate(prevProps: PluginTabProps, prevState: AiChatManagerState) {
    if (prevState.data !== this.state.data) {
      saveState(this.state.data)
    }

    const prevActive = this.getActiveChat(prevState.data)
    const active = this.getActiveChat()
    const previousCount = prevActive?.messages.length ?? 0
    const currentCount = active?.messages.length ?? 0
    if (previousCount !== currentCount || prevState.sendingChatId !== this.state.sendingChatId) {
      window.setTimeout(() => {
        this.bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
      }, 0)
    }
  }

  componentWillUnmount() {
    this.abortController?.abort()
  }

  private getActiveChat(data = this.state.data) {
    return data.chats.find(chat => chat.id === data.selectedChatId) ?? data.chats[0] ?? null
  }

  private updateData(updater: (current: PersistedState) => PersistedState, extras?: Partial<AiChatManagerState>) {
    this.setState(prev => {
      const nextState: AiChatManagerState = {
        ...prev,
        ...extras,
        data: ensureStateShape(updater(prev.data)),
      }
      return nextState
    })
  }

  private updateChat(chatId: string, updater: (chat: ChatSession) => ChatSession, extras?: Partial<AiChatManagerState>) {
    this.updateData(current => ({
      ...current,
      chats: current.chats.map(chat => chat.id === chatId ? updater(chat) : chat),
    }), extras)
  }

  private selectChat = (chatId: string) => {
    const selected = this.state.data.chats.find(chat => chat.id === chatId)
    this.updateData(current => ({
      ...current,
      selectedChatId: chatId,
    }), {
      showSystemPrompt: Boolean(selected?.systemPrompt),
    })
  }

  private createNewChat = () => {
    const chat = createChat(this.state.data.defaultModel || this.state.models[0]?.name || '')
    this.updateData(current => ({
      ...current,
      selectedChatId: chat.id,
      chats: [chat, ...current.chats],
    }), {
      showSystemPrompt: false,
    })
  }

  private deleteChat = (chatId: string) => {
    this.setState(prev => {
      const remaining = prev.data.chats.filter(chat => chat.id !== chatId)
      let nextData: PersistedState
      let showSystemPrompt = false

      if (remaining.length === 0) {
        const replacement = createChat(prev.data.defaultModel || prev.models[0]?.name || '')
        nextData = ensureStateShape({
          ...prev.data,
          selectedChatId: replacement.id,
          chats: [replacement],
        })
      } else {
        const selectedChatId = prev.data.selectedChatId === chatId
          ? remaining[0].id
          : prev.data.selectedChatId
        nextData = ensureStateShape({
          ...prev.data,
          selectedChatId,
          chats: remaining,
        })
        const nextActive = remaining.find(chat => chat.id === selectedChatId) ?? remaining[0]
        showSystemPrompt = Boolean(nextActive?.systemPrompt)
      }

      return {
        data: nextData,
        showSystemPrompt,
      }
    })
  }

  private commitBaseUrl = (value = this.state.baseUrlDraft) => {
    const normalized = normalizeBaseUrl(value)
    this.setState(prev => ({
      baseUrlDraft: normalized,
      data: ensureStateShape({
        ...prev.data,
        baseUrl: normalized,
      }),
    }))
    return normalized
  }

  private refreshModels = async (overrideBaseUrl?: string) => {
    const endpoint = normalizeBaseUrl(overrideBaseUrl ?? this.state.data.baseUrl)
    this.setState({
      connectionState: 'loading',
      modelsError: '',
    })

    try {
      const [tagsData, psData] = await Promise.all([
        readJson(`${endpoint}/api/tags`),
        readJson(`${endpoint}/api/ps`).catch(() => ({ models: [] })),
      ])

      const models = Array.isArray(tagsData?.models) ? tagsData.models as OllamaModel[] : []
      const runningModels = Array.isArray(psData?.models)
        ? psData.models
            .map((item: any) => typeof item?.name === 'string' ? item.name : '')
            .filter(Boolean)
        : []

      this.setState(prev => {
        const defaultModel = prev.data.defaultModel && models.some(model => model.name === prev.data.defaultModel)
          ? prev.data.defaultModel
          : models[0]?.name ?? prev.data.defaultModel

        const chats = prev.data.chats.map(chat => chat.model ? chat : { ...chat, model: defaultModel })

        return {
          baseUrlDraft: endpoint,
          models,
          runningModels,
          connectionState: 'online',
          modelsError: '',
          data: ensureStateShape({
            ...prev.data,
            baseUrl: endpoint,
            defaultModel,
            chats,
          }),
        }
      })
    } catch (error: any) {
      this.setState({
        connectionState: 'offline',
        modelsError: error?.message ?? 'Unable to reach Ollama.',
      })
    }
  }

  private sendMessage = async () => {
    const activeChat = this.getActiveChat()
    if (!activeChat || this.state.sendingChatId) return

    const content = activeChat.draft.trim()
    const model = activeChat.model.trim() || this.state.data.defaultModel || this.state.models[0]?.name || ''
    if (!content || !model) return

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content,
      createdAt: nowIso(),
    }

    const targetChat: ChatSession = {
      ...activeChat,
      title: activeChat.title === DEFAULT_TITLE && activeChat.messages.length === 0
        ? deriveTitle(content)
        : activeChat.title,
      model,
      draft: '',
      updatedAt: nowIso(),
      messages: [...activeChat.messages, userMessage],
    }

    this.abortController = new AbortController()
    this.setState(prev => ({
      sendingChatId: activeChat.id,
      data: ensureStateShape({
        ...prev.data,
        chats: prev.data.chats.map(chat => chat.id === activeChat.id ? targetChat : chat),
      }),
    }))

    try {
      const payloadMessages = [
        ...(targetChat.systemPrompt.trim()
          ? [{ role: 'system', content: targetChat.systemPrompt.trim() }]
          : []),
        ...targetChat.messages.map(message => ({
          role: message.role,
          content: message.content,
        })),
      ]

      const data = await readJson(`${normalizeBaseUrl(this.state.data.baseUrl)}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          stream: false,
          messages: payloadMessages,
        }),
        signal: this.abortController.signal,
      })

      const message = (data?.message ?? {}) as OllamaResponseMessage
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: typeof message.content === 'string' && message.content.trim()
          ? message.content
          : 'Ollama returned an empty response.',
        thinking: typeof message.thinking === 'string' ? message.thinking : undefined,
        createdAt: nowIso(),
      }

      this.updateChat(activeChat.id, chat => ({
        ...chat,
        updatedAt: nowIso(),
        messages: [...chat.messages, assistantMessage],
      }), {
        sendingChatId: null,
      })
      this.abortController = null
      this.refreshModels().catch(() => {})
    } catch (error: any) {
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: error?.name === 'AbortError'
          ? 'Request cancelled.'
          : `Error: ${error?.message ?? 'Unknown Ollama error.'}`,
        createdAt: nowIso(),
        error: true,
      }

      this.updateChat(activeChat.id, chat => ({
        ...chat,
        updatedAt: nowIso(),
        messages: [...chat.messages, assistantMessage],
      }), {
        sendingChatId: null,
      })
      this.abortController = null
    }
  }

  render() {
    const { context } = this.props
    const { data, baseUrlDraft, models, runningModels, connectionState, modelsError, sendingChatId, showSystemPrompt } = this.state
    const activeChat = this.getActiveChat()
    const sortedChats = [...data.chats].sort((a, b) => {
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })

    const statusClass = connectionState === 'online'
      ? 'ai-manager__status ai-manager__status--online'
      : connectionState === 'offline'
        ? 'ai-manager__status ai-manager__status--offline'
        : 'ai-manager__status'

    return (
      <div className="ai-manager">
        <div className="ai-manager__shell">
          <aside className="ai-manager__sidebar">
            <div className="ai-manager__topbar">
              <div className="ai-manager__eyebrow">
                <div className="ai-manager__title-wrap">
                  <div className="ai-manager__eyebrow-label">Local AI Workspace</div>
                  <div className="ai-manager__title">AI Chat Manager</div>
                  <div className="ai-manager__subtitle">Ollama-backed chats with a two-panel manager instead of a full-screen takeover.</div>
                </div>
                <div className={statusClass}>
                  <span className="ai-manager__status-dot" />
                  <span>
                    {connectionState === 'online' && 'Ollama online'}
                    {connectionState === 'offline' && 'Ollama offline'}
                    {connectionState === 'loading' && 'Checking'}
                    {connectionState === 'idle' && 'Not checked'}
                  </span>
                </div>
              </div>

              <div className="ai-manager__controls">
                <div className="ai-manager__field">
                  <label className="ai-manager__label">Ollama endpoint</label>
                  <div className="ai-manager__field-row">
                    <input
                      className="ai-manager__input"
                      value={baseUrlDraft}
                      placeholder={DEFAULT_BASE_URL}
                      onChange={event => this.setState({ baseUrlDraft: event.target.value })}
                      onBlur={() => {
                        const next = this.commitBaseUrl()
                        this.refreshModels(next).catch(() => {})
                      }}
                      onKeyDown={event => {
                        if (event.key === 'Enter') {
                          const next = this.commitBaseUrl()
                          this.refreshModels(next).catch(() => {})
                        }
                      }}
                    />
                  </div>
                  <div className="ai-manager__hint">Default local API endpoint from Ollama is `http://localhost:11434`.</div>
                </div>

                <div className="ai-manager__button-row">
                  <button className="ai-manager__button ai-manager__button--primary" onClick={this.createNewChat}>
                    New chat
                  </button>
                  <button className="ai-manager__button" onClick={() => this.refreshModels().catch(() => {})}>
                    Refresh models
                  </button>
                  {context.executeCommand && (
                    <button className="ai-manager__button ai-manager__button--ghost" onClick={() => context.executeCommand?.('ollama list')}>
                      Run `ollama list`
                    </button>
                  )}
                </div>

                {modelsError && <div className="ai-manager__error">{modelsError}</div>}
              </div>
            </div>

            <div className="ai-manager__models">
              <div className="ai-manager__chat-list-header">
                <div className="ai-manager__chat-list-title">Running models</div>
              </div>
              <div className="ai-manager__chips">
                {runningModels.length > 0 ? runningModels.map(name => (
                  <span key={name} className="ai-manager__chip ai-manager__chip--active">{name}</span>
                )) : (
                  <span className="ai-manager__chip">No active models</span>
                )}
              </div>
            </div>

            <div className="ai-manager__chat-list">
              <div className="ai-manager__chat-list-header">
                <div className="ai-manager__chat-list-title">Chats</div>
                <span className="ai-manager__hint">{data.chats.length} saved</span>
              </div>

              {sortedChats.length === 0 ? (
                <div className="ai-manager__chat-list-empty">Create your first chat to start talking to a local Ollama model.</div>
              ) : (
                sortedChats.map(chat => (
                  <button
                    key={chat.id}
                    className={`ai-manager__chat-item${chat.id === activeChat?.id ? ' ai-manager__chat-item--active' : ''}`}
                    onClick={() => this.selectChat(chat.id)}
                  >
                    <div className="ai-manager__chat-item-main">
                      <div className="ai-manager__chat-item-title">{chat.title}</div>
                      <div className="ai-manager__chat-item-meta">
                        <span>{chat.model || 'No model'}</span>
                        <span>{chat.messages.length} msgs</span>
                        <span>{formatRelative(chat.updatedAt)}</span>
                      </div>
                      <div className="ai-manager__chat-item-preview">{getChatPreview(chat)}</div>
                    </div>
                    <span
                      className="ai-manager__button ai-manager__button--ghost ai-manager__chat-item-delete"
                      onClick={event => {
                        event.preventDefault()
                        event.stopPropagation()
                        this.deleteChat(chat.id)
                      }}
                    >
                      Delete
                    </span>
                  </button>
                ))
              )}
            </div>
          </aside>

          <section className="ai-manager__main">
            {activeChat ? (
              <>
                <div className="ai-manager__main-header">
                  <div className="ai-manager__main-row">
                    <div className="ai-manager__main-title-wrap">
                      <input
                        className="ai-manager__input ai-manager__main-title"
                        value={activeChat.title}
                        onChange={event => this.updateChat(activeChat.id, chat => ({
                          ...chat,
                          title: event.target.value || DEFAULT_TITLE,
                          updatedAt: nowIso(),
                        }))}
                      />
                      <div className="ai-manager__main-meta">
                        <span className="ai-manager__pill"><strong>{activeChat.messages.length}</strong> messages</span>
                        <span className="ai-manager__pill"><strong>{activeChat.model || 'unassigned'}</strong> model</span>
                        {context.cwd && <span className="ai-manager__pill">cwd: <strong>{context.cwd}</strong></span>}
                        <span className="ai-manager__pill">updated <strong>{formatRelative(activeChat.updatedAt)}</strong></span>
                      </div>
                    </div>

                    <div className="ai-manager__main-actions">
                      <button className="ai-manager__button" onClick={() => this.setState({ showSystemPrompt: !showSystemPrompt })}>
                        {showSystemPrompt ? 'Hide system prompt' : 'Show system prompt'}
                      </button>
                      <button
                        className="ai-manager__button ai-manager__button--danger"
                        onClick={() => this.updateChat(activeChat.id, chat => ({
                          ...chat,
                          messages: [],
                          updatedAt: nowIso(),
                        }))}
                        disabled={activeChat.messages.length === 0}
                      >
                        Clear chat
                      </button>
                    </div>
                  </div>

                  <div className="ai-manager__settings-grid">
                    <div className="ai-manager__field">
                      <label className="ai-manager__label">Model</label>
                      <input
                        className="ai-manager__input"
                        list="ai-manager-models"
                        value={activeChat.model}
                        placeholder={data.defaultModel || models[0]?.name || 'llama3.2'}
                        onChange={event => this.updateChat(activeChat.id, chat => ({
                          ...chat,
                          model: event.target.value,
                          updatedAt: nowIso(),
                        }))}
                        onBlur={event => this.updateData(current => ({
                          ...current,
                          defaultModel: event.target.value.trim() || current.defaultModel,
                        }))}
                      />
                      <datalist id="ai-manager-models">
                        {models.map(model => (
                          <option key={model.name} value={model.name}>
                            {[model.details?.parameter_size, model.details?.quantization_level, formatBytes(model.size)].filter(Boolean).join(' • ')}
                          </option>
                        ))}
                      </datalist>
                    </div>

                    <div className="ai-manager__field">
                      <label className="ai-manager__label">Endpoint snapshot</label>
                      <div className="ai-manager__readout">{data.baseUrl}</div>
                    </div>
                  </div>

                  {showSystemPrompt && (
                    <div className="ai-manager__field">
                      <label className="ai-manager__label">System prompt</label>
                      <textarea
                        className="ai-manager__textarea"
                        rows={4}
                        placeholder="Optional system behavior for this chat."
                        value={activeChat.systemPrompt}
                        onChange={event => this.updateChat(activeChat.id, chat => ({
                          ...chat,
                          systemPrompt: event.target.value,
                          updatedAt: nowIso(),
                        }))}
                      />
                    </div>
                  )}
                </div>

                <div className="ai-manager__messages">
                  {activeChat.messages.length === 0 ? (
                    <div className="ai-manager__empty">
                      <div className="ai-manager__empty-card">
                        <div className="ai-manager__empty-title">Start a local conversation</div>
                        <div className="ai-manager__empty-text">
                          This tab talks directly to Ollama on your machine. Pick a model, write a prompt, and the conversation stays in CMD IDE between sessions.
                        </div>
                        <ul className="ai-manager__empty-list">
                          <li>Discovered models appear from `GET /api/tags`.</li>
                          <li>Completions are sent to `POST /api/chat` with `stream: false`.</li>
                          <li>Each chat can keep its own model and system prompt.</li>
                        </ul>
                      </div>

                      {models.length > 0 && (
                        <div className="ai-manager__empty-card">
                          <div className="ai-manager__chat-list-title" style={{ marginBottom: 12 }}>Available models</div>
                          <div className="ai-manager__chips">
                            {models.map(model => (
                              <span key={model.name} className="ai-manager__chip">
                                {model.name}
                                {model.details?.parameter_size ? ` • ${model.details.parameter_size}` : ''}
                                {model.details?.quantization_level ? ` • ${model.details.quantization_level}` : ''}
                                {model.size ? ` • ${formatBytes(model.size)}` : ''}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="ai-manager__stream">
                      {activeChat.messages.map(message => (
                        <div
                          key={message.id}
                          className={`ai-manager__message ai-manager__message--${message.role}${message.error ? ' ai-manager__message--error' : ''}`}
                        >
                          <div className="ai-manager__avatar">{message.role === 'assistant' ? 'AI' : 'YOU'}</div>
                          <div className="ai-manager__bubble">
                            <div className="ai-manager__bubble-meta">
                              <span>{message.role === 'assistant' ? 'Assistant' : 'User'}</span>
                              <span>{formatRelative(message.createdAt)}</span>
                            </div>
                            <div className="ai-manager__bubble-content">
                              {message.role === 'assistant'
                                ? renderMessageContent(message.content, context.executeCommand ? code => context.executeCommand?.(code) : undefined)
                                : message.content}
                            </div>
                            {message.thinking && (
                              <div className="ai-manager__thinking">
                                <div className="ai-manager__thinking-title">Thinking</div>
                                <div className="ai-manager__thinking-body">{message.thinking}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}

                      {sendingChatId === activeChat.id && (
                        <div className="ai-manager__message ai-manager__message--assistant">
                          <div className="ai-manager__avatar">AI</div>
                          <div className="ai-manager__bubble">
                            <div className="ai-manager__spinner">Waiting for Ollama...</div>
                          </div>
                        </div>
                      )}

                      <div ref={this.bottomRef} />
                    </div>
                  )}
                </div>

                <div className="ai-manager__composer">
                  <div className="ai-manager__composer-box">
                    <div className="ai-manager__composer-row">
                      <textarea
                        className="ai-manager__composer-input"
                        placeholder="Message your local model..."
                        value={activeChat.draft}
                        onChange={event => this.updateChat(activeChat.id, chat => ({
                          ...chat,
                          draft: event.target.value,
                        }))}
                        onKeyDown={event => {
                          if (event.key === 'Enter' && !event.shiftKey) {
                            event.preventDefault()
                            this.sendMessage().catch(() => {})
                          }
                        }}
                      />
                    </div>
                    <div className="ai-manager__composer-actions">
                      <div className="ai-manager__composer-meta">
                        <span className="ai-manager__kbd">Enter</span>
                        <span>send</span>
                        <span className="ai-manager__kbd">Shift + Enter</span>
                        <span>newline</span>
                      </div>

                      <div className="ai-manager__button-row">
                        {sendingChatId === activeChat.id ? (
                          <button
                            className="ai-manager__button ai-manager__button--danger ai-manager__send"
                            onClick={() => this.abortController?.abort()}
                          >
                            Stop request
                          </button>
                        ) : (
                          <button
                            className="ai-manager__button ai-manager__button--primary ai-manager__send"
                            onClick={() => this.sendMessage().catch(() => {})}
                            disabled={!activeChat.draft.trim() || !(activeChat.model.trim() || data.defaultModel || models[0]?.name)}
                          >
                            Send to Ollama
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="ai-manager__footer-note">
                    Local chats are stored in browser storage under `{STORAGE_KEY}`.
                  </div>
                </div>
              </>
            ) : null}
          </section>
        </div>
      </div>
    )
  }
}

const plugin: Plugin = {
  id: 'ai',
  name: 'AI Chat Manager',
  description: 'Local Ollama chat manager with a two-panel workspace and persistent multi-chat sessions.',
  author: 'Command-IDE',
  version: '1.0.0',
  tabType: 'ai',
  tabTitle: 'AI Chat Manager',
  TabComponent: AiChatManagerTab,
  commands: [
    {
      name: 'ai',
      description: 'Open AI Chat Manager',
    },
  ],
  checkRequirements: () => null,
}

export default plugin
