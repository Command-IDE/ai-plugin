import React from 'react'
import type { Plugin, PluginTabProps } from '@cmdide/plugin-sdk'

const STORAGE_KEY = 'ai-plugin:chat-manager'
const DEFAULT_BASE_URL = 'http://localhost:11434'
const DEFAULT_TITLE = 'New chat'

const CSS = `
.aim{height:100%;background:#1c1c1e;color:#aeaeb2;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',system-ui,sans-serif;font-size:12px;display:flex;flex-direction:column;overflow:hidden}
.aim *{box-sizing:border-box}
.aim__layout{display:flex;flex:1;min-height:0;overflow:hidden}

/* ── Sidebar ── */
.aim__sidebar{width:260px;min-width:260px;display:flex;flex-direction:column;border-right:1px solid rgba(255,255,255,.08);background:#252527;overflow:hidden}
.aim__sidebar-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.08);min-height:42px;flex-shrink:0;gap:8px}
.aim__brand{font-size:12px;font-weight:600;color:#c7c7cc;letter-spacing:.01em;white-space:nowrap}
.aim__status{display:flex;align-items:center;gap:5px;font-size:11px;color:#636366;flex-shrink:0;white-space:nowrap}
.aim__status-dot{width:6px;height:6px;border-radius:50%;background:#636366;flex-shrink:0;transition:background 180ms ease}
.aim__status--online .aim__status-dot{background:#30D158}
.aim__status--offline .aim__status-dot{background:#FF453A}
.aim__status--loading .aim__status-dot{background:#FF9F0A}

.aim__sidebar-controls{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:8px;flex-shrink:0}
.aim__label{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366;margin-bottom:3px;display:block}

.aim__input{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;color:#aeaeb2;padding:5px 10px;font-size:12px;font-family:inherit;outline:none;transition:border-color 100ms ease}
.aim__input:focus{border-color:rgba(10,132,255,.5)}
.aim__input::placeholder{color:#636366}

.aim__running{display:flex;flex-wrap:wrap;gap:4px;min-height:20px;align-items:center}
.aim__chip{display:inline-flex;align-items:center;padding:2px 7px;border-radius:4px;font-size:10.5px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#aeaeb2;line-height:1.4}
.aim__chip--active{background:rgba(48,209,88,.1);border-color:rgba(48,209,88,.25);color:#30D158}

.aim__sidebar-actions{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.08);flex-shrink:0;flex-wrap:wrap}

.aim__chat-list{flex:1;overflow-y:auto;padding:6px 8px 12px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.13) transparent}
.aim__chat-list-head{display:flex;align-items:center;justify-content:space-between;padding:5px 4px 7px}
.aim__section-title{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366;font-weight:600}

.aim__chat-item{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;border:1px solid transparent;padding:8px 8px 8px 10px;border-radius:6px;background:none;color:inherit;margin-bottom:2px;cursor:pointer;transition:background 100ms ease,border-color 100ms ease;font-family:inherit;font-size:inherit}
.aim__chat-item:hover{background:rgba(255,255,255,.07)}
.aim__chat-item--active{background:rgba(10,132,255,.14);border-color:rgba(10,132,255,.35)}
.aim__chat-item--active:hover{background:rgba(10,132,255,.18)}
.aim__chat-item-body{flex:1;min-width:0}
.aim__chat-item-title{font-size:12px;font-weight:500;color:#c7c7cc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px;line-height:1.3}
.aim__chat-item--active .aim__chat-item-title{color:#fff}
.aim__chat-item-meta{display:flex;align-items:center;gap:4px;font-size:10.5px;color:#636366;line-height:1.3}
.aim__chat-item-dot{opacity:.4}
.aim__chat-item-preview{font-size:11px;color:#636366;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}
.aim__chat-item-del{padding:2px 6px;border-radius:4px;border:none;background:none;color:#636366;cursor:pointer;font-size:12px;font-family:inherit;opacity:0;transition:opacity 100ms ease,color 100ms ease,background 100ms ease;flex-shrink:0;line-height:1;align-self:center}
.aim__chat-item:hover .aim__chat-item-del{opacity:.6}
.aim__chat-item-del:hover{opacity:1 !important;color:#FF453A;background:rgba(255,69,58,.12)}

.aim__chat-list-empty{padding:14px 4px;font-size:11px;color:#636366;line-height:1.5}

/* ── Buttons ── */
.aim__btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:6px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#aeaeb2;font-size:11.5px;font-family:inherit;cursor:pointer;transition:background 100ms ease,border-color 100ms ease,color 100ms ease;white-space:nowrap;line-height:1}
.aim__btn:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.13);color:#c7c7cc}
.aim__btn:disabled{opacity:.4;cursor:not-allowed;pointer-events:none}
.aim__btn--primary{background:rgba(10,132,255,.15);border-color:rgba(10,132,255,.35);color:#409CFF}
.aim__btn--primary:hover{background:rgba(10,132,255,.25);border-color:rgba(10,132,255,.5);color:#fff}
.aim__btn--danger:hover{background:rgba(255,69,58,.12);border-color:rgba(255,69,58,.3);color:#FF453A}
.aim__btn--sm{padding:3px 9px;font-size:11px;border-radius:4px}
.aim__btn--ghost{background:none;border-color:transparent;color:#636366}
.aim__btn--ghost:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.08);color:#aeaeb2}

/* ── Main area ── */
.aim__main{flex:1;min-width:0;display:flex;flex-direction:column;background:#1c1c1e}

.aim__toolbar{display:flex;align-items:center;gap:8px;padding:6px 14px;border-bottom:1px solid rgba(255,255,255,.08);min-height:42px;flex-shrink:0;flex-wrap:wrap;background:#252527}
.aim__toolbar-title{background:none;border:1px solid transparent;border-radius:4px;color:#c7c7cc;font-size:12.5px;font-weight:600;font-family:inherit;padding:3px 6px;outline:none;transition:border-color 100ms ease,background 100ms ease;flex:0 1 200px;min-width:80px}
.aim__toolbar-title:hover{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.08)}
.aim__toolbar-title:focus{border-color:rgba(10,132,255,.5);background:rgba(255,255,255,.04)}
.aim__toolbar-sep{width:1px;height:14px;background:rgba(255,255,255,.08);flex-shrink:0}
.aim__toolbar-right{display:flex;align-items:center;gap:6px;margin-left:auto;flex-shrink:0;flex-wrap:wrap}
.aim__meta-badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:4px;font-size:10.5px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);color:#636366;white-space:nowrap}

.aim__model-input{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;color:#aeaeb2;padding:3px 8px;font-size:11.5px;font-family:inherit;outline:none;transition:border-color 100ms ease;width:160px}
.aim__model-input:focus{border-color:rgba(10,132,255,.5)}
.aim__model-input::placeholder{color:#636366}

/* ── System prompt panel ── */
.aim__system-prompt{padding:8px 14px 10px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.012);flex-shrink:0}
.aim__textarea{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;color:#aeaeb2;padding:7px 10px;font-size:12px;font-family:inherit;outline:none;resize:vertical;line-height:1.5;transition:border-color 100ms ease}
.aim__textarea:focus{border-color:rgba(10,132,255,.5)}
.aim__textarea::placeholder{color:#636366}

/* ── Messages ── */
.aim__messages{flex:1;min-height:0;overflow-y:auto;padding:14px 16px 10px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.13) transparent}

.aim__empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center}
.aim__empty-icon{font-size:28px;opacity:.3;margin-bottom:4px}
.aim__empty-title{font-size:13px;font-weight:600;color:#8e8e93;margin-bottom:4px}
.aim__empty-text{font-size:11.5px;line-height:1.6;color:#636366;max-width:300px}
.aim__empty-models{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:360px;margin-top:2px}

.aim__msg{display:flex;gap:10px;align-items:flex-start}
.aim__msg--user{flex-direction:row-reverse}
.aim__msg-avatar{width:22px;height:22px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;letter-spacing:.05em;flex-shrink:0;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:#8e8e93;margin-top:2px}
.aim__msg--assistant .aim__msg-avatar{background:rgba(10,132,255,.14);border-color:rgba(10,132,255,.25);color:#409CFF}
.aim__msg--user .aim__msg-avatar{background:rgba(255,159,10,.14);border-color:rgba(255,159,10,.25);color:#FF9F0A}
.aim__msg-body{flex:1;min-width:0;max-width:min(76ch,100%)}
.aim__msg--user .aim__msg-body{display:flex;flex-direction:column;align-items:flex-end}
.aim__msg-meta{display:flex;align-items:center;gap:5px;margin-bottom:4px;font-size:10.5px;color:#636366}
.aim__msg--user .aim__msg-meta{justify-content:flex-end}
.aim__msg-bubble{padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:#c7c7cc;word-break:break-word;font-size:12.5px}
.aim__msg--user .aim__msg-bubble{background:rgba(10,132,255,.14);border-color:rgba(10,132,255,.25);color:#ddeeff}
.aim__msg--error .aim__msg-bubble{background:rgba(255,69,58,.08);border-color:rgba(255,69,58,.2);color:#ff8a80}
.aim__msg-text{white-space:pre-wrap;line-height:1.65}

.aim__thinking{margin-top:8px;padding:7px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02)}
.aim__thinking-label{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366;margin-bottom:4px}
.aim__thinking-body{font-size:11.5px;line-height:1.55;color:#636366;white-space:pre-wrap}

.aim__code{margin-top:8px;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#0d0d0f;font-family:'Cascadia Code','SF Mono','Fira Code','JetBrains Mono',Menlo,Monaco,monospace;white-space:normal}
.aim__code-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 10px;border-bottom:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02)}
.aim__code-lang{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#636366}
.aim__code-pre{margin:0;padding:10px 14px;overflow-x:auto;font-size:11.5px;line-height:1.6;color:#c7c7cc;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.13) transparent}

.aim__spinner{display:flex;align-items:center;gap:7px;font-size:11.5px;color:#636366;padding:2px 0;line-height:1.65}
.aim__spinner::before{content:'';width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(255,255,255,.1);border-top-color:#0A84FF;animation:aim-spin .7s linear infinite;flex-shrink:0}
@keyframes aim-spin{to{transform:rotate(360deg)}}

.aim__error{font-size:11.5px;line-height:1.5;color:#FF453A;background:rgba(255,69,58,.08);border:1px solid rgba(255,69,58,.18);padding:7px 10px;border-radius:6px}
.aim__hint{font-size:10.5px;color:#636366;line-height:1.5}

/* ── Composer ── */
.aim__composer{padding:10px 14px 14px;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}
.aim__composer-box{border:1px solid rgba(255,255,255,.08);border-radius:10px;background:rgba(255,255,255,.03);overflow:hidden;transition:border-color 100ms ease}
.aim__composer-box:focus-within{border-color:rgba(10,132,255,.4)}
.aim__composer-input{width:100%;min-height:70px;max-height:180px;background:none;border:none;color:#c7c7cc;padding:10px 12px;font-size:12.5px;font-family:inherit;outline:none;resize:none;line-height:1.55;display:block}
.aim__composer-input::placeholder{color:#636366}
.aim__composer-footer{display:flex;align-items:center;justify-content:space-between;padding:5px 8px 5px 10px;border-top:1px solid rgba(255,255,255,.06)}
.aim__kbd{display:inline-flex;align-items:center;padding:1px 5px;border-radius:3px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);font-size:10px;color:#636366}
.aim__composer-hints{display:flex;align-items:center;gap:5px;font-size:10.5px;color:#636366}
.aim__composer-actions{display:flex;align-items:center;gap:6px}

/* ── Responsive ── */
@media (max-width:860px){
  .aim__layout{flex-direction:column}
  .aim__sidebar{width:100%;min-width:0;border-right:none;border-bottom:1px solid rgba(255,255,255,.08);max-height:44%;flex-shrink:0}
  .aim__chat-list{max-height:140px}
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
      <div key={`code-${key++}`} className="aim__code">
        <div className="aim__code-header">
          <span className="aim__code-lang">{language}</span>
          {onRun && code && (
            <button className="aim__btn aim__btn--ghost aim__btn--sm" onClick={() => onRun(code)}>
              Run in terminal
            </button>
          )}
        </div>
        <pre className="aim__code-pre">{code}</pre>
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
    this.setState({ connectionState: 'loading', modelsError: '' })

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
        const defaultModel = prev.data.defaultModel && models.some(m => m.name === prev.data.defaultModel)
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, stream: false, messages: payloadMessages }),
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
      }), { sendingChatId: null })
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
      }), { sendingChatId: null })
      this.abortController = null
    }
  }

  render() {
    const { context } = this.props
    const { data, baseUrlDraft, models, runningModels, connectionState, modelsError, sendingChatId, showSystemPrompt } = this.state
    const activeChat = this.getActiveChat()
    const sortedChats = [...data.chats].sort((a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )

    const statusLabel =
      connectionState === 'online' ? 'Ollama online' :
      connectionState === 'offline' ? 'Offline' :
      connectionState === 'loading' ? 'Connecting…' : 'Not connected'

    const canSend = Boolean(
      activeChat?.draft.trim() &&
      (activeChat?.model.trim() || data.defaultModel || models[0]?.name)
    )

    return (
      <div className="aim">
        <div className="aim__layout">

          {/* ── Sidebar ── */}
          <aside className="aim__sidebar">

            {/* Header */}
            <div className="aim__sidebar-head">
              <span className="aim__brand">AI Chat</span>
              <div className={`aim__status aim__status--${connectionState}`}>
                <span className="aim__status-dot" />
                <span>{statusLabel}</span>
              </div>
            </div>

            {/* Endpoint + Running models */}
            <div className="aim__sidebar-controls">
              <div>
                <label className="aim__label">Ollama endpoint</label>
                <input
                  className="aim__input"
                  value={baseUrlDraft}
                  placeholder={DEFAULT_BASE_URL}
                  onChange={e => this.setState({ baseUrlDraft: e.target.value })}
                  onBlur={() => {
                    const next = this.commitBaseUrl()
                    this.refreshModels(next).catch(() => {})
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const next = this.commitBaseUrl()
                      this.refreshModels(next).catch(() => {})
                    }
                  }}
                />
              </div>

              <div>
                <label className="aim__label">Running</label>
                <div className="aim__running">
                  {runningModels.length > 0
                    ? runningModels.map(name => (
                        <span key={name} className="aim__chip aim__chip--active">{name}</span>
                      ))
                    : <span className="aim__hint">None active</span>
                  }
                </div>
              </div>

              {modelsError && <div className="aim__error">{modelsError}</div>}
            </div>

            {/* Action row */}
            <div className="aim__sidebar-actions">
              <button className="aim__btn aim__btn--primary aim__btn--sm" onClick={this.createNewChat}>
                + New chat
              </button>
              <button
                className="aim__btn aim__btn--sm"
                onClick={() => this.refreshModels().catch(() => {})}
                disabled={connectionState === 'loading'}
              >
                Refresh
              </button>
              {context.executeCommand && (
                <button
                  className="aim__btn aim__btn--ghost aim__btn--sm"
                  onClick={() => context.executeCommand?.('ollama list')}
                >
                  ollama list
                </button>
              )}
            </div>

            {/* Chat list */}
            <div className="aim__chat-list">
              <div className="aim__chat-list-head">
                <span className="aim__section-title">Chats</span>
                <span className="aim__hint">{data.chats.length}</span>
              </div>

              {sortedChats.length === 0 ? (
                <div className="aim__chat-list-empty">
                  No chats yet — click "+ New chat" to get started.
                </div>
              ) : (
                sortedChats.map(chat => (
                  <button
                    key={chat.id}
                    className={`aim__chat-item${chat.id === activeChat?.id ? ' aim__chat-item--active' : ''}`}
                    onClick={() => this.selectChat(chat.id)}
                  >
                    <div className="aim__chat-item-body">
                      <div className="aim__chat-item-title">{chat.title}</div>
                      <div className="aim__chat-item-meta">
                        <span>{chat.model || '—'}</span>
                        <span className="aim__chat-item-dot">·</span>
                        <span>{chat.messages.length} msgs</span>
                        <span className="aim__chat-item-dot">·</span>
                        <span>{formatRelative(chat.updatedAt)}</span>
                      </div>
                      <div className="aim__chat-item-preview">{getChatPreview(chat)}</div>
                    </div>
                    <span
                      className="aim__chat-item-del"
                      role="button"
                      aria-label="Delete chat"
                      onClick={e => {
                        e.preventDefault()
                        e.stopPropagation()
                        this.deleteChat(chat.id)
                      }}
                    >
                      ✕
                    </span>
                  </button>
                ))
              )}
            </div>
          </aside>

          {/* ── Main area ── */}
          <section className="aim__main">
            {activeChat && (
              <>
                {/* Toolbar */}
                <div className="aim__toolbar">
                  <input
                    className="aim__toolbar-title"
                    value={activeChat.title}
                    title="Click to rename this chat"
                    onChange={e => this.updateChat(activeChat.id, chat => ({
                      ...chat,
                      title: e.target.value || DEFAULT_TITLE,
                      updatedAt: nowIso(),
                    }))}
                  />

                  <div className="aim__toolbar-sep" />
                  <span className="aim__meta-badge">{activeChat.messages.length} msgs</span>

                  <div className="aim__toolbar-right">
                    <input
                      className="aim__model-input"
                      list="aim-models-list"
                      value={activeChat.model}
                      placeholder={data.defaultModel || models[0]?.name || 'model'}
                      title="Select or type a model name"
                      onChange={e => this.updateChat(activeChat.id, chat => ({
                        ...chat,
                        model: e.target.value,
                        updatedAt: nowIso(),
                      }))}
                      onBlur={e => this.updateData(current => ({
                        ...current,
                        defaultModel: e.target.value.trim() || current.defaultModel,
                      }))}
                    />
                    <datalist id="aim-models-list">
                      {models.map(m => (
                        <option key={m.name} value={m.name}>
                          {[m.details?.parameter_size, m.details?.quantization_level, formatBytes(m.size)].filter(Boolean).join(' · ')}
                        </option>
                      ))}
                    </datalist>

                    <button
                      className="aim__btn aim__btn--sm"
                      onClick={() => this.setState({ showSystemPrompt: !showSystemPrompt })}
                    >
                      {showSystemPrompt ? 'Hide system' : 'System'}
                    </button>

                    <button
                      className="aim__btn aim__btn--sm aim__btn--danger"
                      onClick={() => this.updateChat(activeChat.id, chat => ({
                        ...chat,
                        messages: [],
                        updatedAt: nowIso(),
                      }))}
                      disabled={activeChat.messages.length === 0}
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* System prompt (toggled) */}
                {showSystemPrompt && (
                  <div className="aim__system-prompt">
                    <label className="aim__label">System prompt</label>
                    <textarea
                      className="aim__textarea"
                      rows={3}
                      placeholder="Optional instructions prepended to every request in this chat…"
                      value={activeChat.systemPrompt}
                      onChange={e => this.updateChat(activeChat.id, chat => ({
                        ...chat,
                        systemPrompt: e.target.value,
                        updatedAt: nowIso(),
                      }))}
                    />
                  </div>
                )}

                {/* Messages */}
                <div className="aim__messages">
                  {activeChat.messages.length === 0 ? (
                    <div className="aim__empty">
                      <div className="aim__empty-icon">◎</div>
                      <div>
                        <div className="aim__empty-title">Start a conversation</div>
                        <div className="aim__empty-text">
                          Pick a model, type a message, and send. Chats are stored locally and persist between sessions.
                        </div>
                      </div>
                      {models.length > 0 && (
                        <div className="aim__empty-models">
                          {models.map(m => (
                            <span key={m.name} className="aim__chip">
                              {m.name}
                              {m.details?.parameter_size ? ` · ${m.details.parameter_size}` : ''}
                              {m.size ? ` · ${formatBytes(m.size)}` : ''}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      {activeChat.messages.map(msg => (
                        <div
                          key={msg.id}
                          className={`aim__msg aim__msg--${msg.role}${msg.error ? ' aim__msg--error' : ''}`}
                        >
                          <div className="aim__msg-avatar">
                            {msg.role === 'assistant' ? 'AI' : 'YOU'}
                          </div>
                          <div className="aim__msg-body">
                            <div className="aim__msg-meta">
                              <span>{msg.role === 'assistant' ? 'Assistant' : 'You'}</span>
                              <span>·</span>
                              <span>{formatRelative(msg.createdAt)}</span>
                            </div>
                            <div className="aim__msg-bubble">
                              <div className="aim__msg-text">
                                {msg.role === 'assistant'
                                  ? renderMessageContent(
                                      msg.content,
                                      context.executeCommand ? code => context.executeCommand?.(code) : undefined
                                    )
                                  : msg.content}
                              </div>
                              {msg.thinking && (
                                <div className="aim__thinking">
                                  <div className="aim__thinking-label">Thinking</div>
                                  <div className="aim__thinking-body">{msg.thinking}</div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}

                      {sendingChatId === activeChat.id && (
                        <div className="aim__msg aim__msg--assistant">
                          <div className="aim__msg-avatar">AI</div>
                          <div className="aim__msg-body">
                            <div className="aim__msg-meta"><span>Assistant</span></div>
                            <div className="aim__msg-bubble">
                              <div className="aim__spinner">Waiting for Ollama…</div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div ref={this.bottomRef} />
                    </>
                  )}
                </div>

                {/* Composer */}
                <div className="aim__composer">
                  <div className="aim__composer-box">
                    <textarea
                      className="aim__composer-input"
                      placeholder={`Message ${activeChat.model || 'your model'}…`}
                      value={activeChat.draft}
                      onChange={e => this.updateChat(activeChat.id, chat => ({
                        ...chat,
                        draft: e.target.value,
                      }))}
                      onKeyDown={e => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          this.sendMessage().catch(() => {})
                        }
                      }}
                    />
                    <div className="aim__composer-footer">
                      <div className="aim__composer-hints">
                        <span className="aim__kbd">↵</span>
                        <span>send</span>
                        <span className="aim__kbd" style={{ marginLeft: 5 }}>⇧↵</span>
                        <span>newline</span>
                      </div>

                      <div className="aim__composer-actions">
                        {sendingChatId === activeChat.id ? (
                          <button
                            className="aim__btn aim__btn--sm aim__btn--danger"
                            onClick={() => this.abortController?.abort()}
                          >
                            Stop
                          </button>
                        ) : (
                          <button
                            className="aim__btn aim__btn--sm aim__btn--primary"
                            onClick={() => this.sendMessage().catch(() => {})}
                            disabled={!canSend}
                          >
                            Send
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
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
