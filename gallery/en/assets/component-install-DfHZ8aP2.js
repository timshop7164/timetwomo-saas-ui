import{v}from"./index-BpnaWrk3.js";import{r as os}from"./AiHandoffPanel-CxbuOKAe.js";import{a,r as us,t as i}from"./query-block-example-Ca6VwGQw.js";import{t as q}from"./dashboard-samples-1U3RbLAB.js";var o=`"use client"
import {
  ProductWorkspace,
  type ProductWorkspaceProps,
} from "./workbench-shared"
import sampleData from "@/sample-data/previews/project-manager.samples.json"
export type ProjectManagerProps = Omit<
  ProductWorkspaceProps,
  "customer" | "initialItems" | "owners" | "notify"
> &
  Partial<Pick<ProductWorkspaceProps, "initialItems" | "owners">>
export default function ProjectManagerExample({
  accountKey = "demo",
  resetKey = "",
  storageKey,
  onNotice,
  ...props
}: ProjectManagerProps = {}) {
  const key =
    storageKey === null
      ? null
      : (storageKey ?? "fandf-workflows-projects-v1") +
        (accountKey === "demo" ? "" : ":" + accountKey)
  return (
    <ProductWorkspace
      key={JSON.stringify([accountKey, resetKey, key])}
      {...props}
      customer={false}
      initialItems={props.initialItems ?? sampleData.initialItems}
      owners={props.owners ?? sampleData.owners}
      storageKey={key}
      notify={onNotice}
    />
  )
}
`,s=`"use client"
import {
  ProductWorkspace,
  type ProductWorkspaceProps,
} from "./workbench-shared"
import sampleData from "@/sample-data/previews/customer-manager.samples.json"
export type CustomerManagerProps = Omit<
  ProductWorkspaceProps,
  "customer" | "initialItems" | "owners" | "notify"
> &
  Partial<Pick<ProductWorkspaceProps, "initialItems" | "owners">>
export default function CustomerManagerExample({
  accountKey = "demo",
  resetKey = "",
  storageKey,
  onNotice,
  ...props
}: CustomerManagerProps = {}) {
  const key =
    storageKey === null
      ? null
      : (storageKey ?? "fandf-workflows-customers-v1") +
        (accountKey === "demo" ? "" : ":" + accountKey)
  return (
    <ProductWorkspace
      key={JSON.stringify([accountKey, resetKey, key])}
      {...props}
      customer={true}
      initialItems={props.initialItems ?? sampleData.initialItems}
      owners={props.owners ?? sampleData.owners}
      storageKey={key}
      notify={onNotice}
    />
  )
}
`,c=`"use client"
import {
  TeamWorkspace,
  type TeamWorkspaceProps as TeamWorkspaceViewProps,
} from "./workbench-shared"
import sampleData from "@/sample-data/previews/team-workspace.samples.json"
export type TeamWorkspaceProps = Omit<
  TeamWorkspaceViewProps,
  "initialTeam" | "notify"
> &
  Partial<Pick<TeamWorkspaceViewProps, "initialTeam">>
export default function TeamWorkspaceExample({
  accountKey = "demo",
  resetKey = "",
  storageKey,
  onNotice,
  ...props
}: TeamWorkspaceProps = {}) {
  const key =
    storageKey === null
      ? null
      : (storageKey ?? "fandf-workflows-team-v1") +
        (accountKey === "demo" ? "" : ":" + accountKey)
  return (
    <TeamWorkspace
      key={JSON.stringify([accountKey, resetKey, key])}
      {...props}
      initialTeam={props.initialTeam ?? sampleData.initialTeam}
      storageKey={key}
      notify={onNotice}
    />
  )
}
`,l=`"use client"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { encodeSelectValue, decodeSelectValue } from "./workbench-select-value"
import { Textarea } from "@/components/ui/textarea"
import { useEffect, useId, useRef, useState } from "react"
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Folder,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Field } from "./WorkbenchField"
import "./workbench-example.css"
import { useLocalDocument } from "./workbench-document"
import { LocalStorageBar } from "./WorkbenchStorageBar"

export type Item = {
  id: number
  name: string
  owner: string
  status: string
  email: string
  note: string
}
type Screen = "ready" | "loading" | "empty" | "error" | "denied"

export function validItems(
  value: unknown,
  customer: boolean,
  owners: readonly string[],
): value is Item[] {
  if (!Array.isArray(value) || value.length > 10_000) return false
  const ids = new Set<number>()
  const statuses = customer
    ? ["New", "In discussion", "Contract"]
    : ["In progress", "In review", "Completed"]
  return value.every((item: unknown) => {
    if (!item || typeof item !== "object") return false
    const row = item as Record<string, unknown>
    if (
      typeof row.id !== "number" ||
      !Number.isSafeInteger(row.id) ||
      row.id < 1 ||
      row.id >= 1_000_000_000 ||
      ids.has(row.id)
    )
      return false
    ids.add(row.id)
    return (
      typeof row.name === "string" &&
      row.name.trim().length > 0 &&
      row.name.length <= 120 &&
      typeof row.email === "string" &&
      row.email.length <= 254 &&
      /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(row.email) &&
      typeof row.owner === "string" &&
      owners.includes(row.owner) &&
      typeof row.status === "string" &&
      statuses.includes(row.status) &&
      typeof row.note === "string" &&
      row.note.length <= 500
    )
  })
}

function PageCheckbox({
  checked,
  mixed,
  onChange,
}: {
  checked: boolean
  mixed: boolean
  onChange: () => void
}) {
  return (
    <Checkbox
      aria-label="Select all rows on this page"
      checked={mixed ? "indeterminate" : checked}
      onCheckedChange={() => onChange()}
    />
  )
}

export type WorkbenchOptions = {
  accountKey?: string
  resetKey?: string
  storageKey?: string | null
  readOnly?: boolean
  onNotice?: (message: string) => void
}
export type ProductWorkspaceProps = WorkbenchOptions & {
  customer: boolean
  initialItems: readonly Item[]
  owners: readonly string[]
  notify?: (message: string) => void
}
export function ProductWorkspace({
  customer,
  initialItems,
  owners,
  storageKey = null,
  readOnly = false,
  notify = () => {},
}: ProductWorkspaceProps) {
  const uid = useId()
  const noun = customer ? "Customer" : "Project"
  const statuses = customer
    ? ["New", "In discussion", "Contract"]
    : ["In progress", "In review", "Completed"]
  const storage = useLocalDocument<Item[]>(
    storageKey,
    () => structuredClone([...initialItems]),
    (value) => validItems(value, customer, owners),
  )
  const items = storage.value
  const storageInvalid = storage.condition === "invalid" || readOnly
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("All")
  const [owner, setOwner] = useState("All")
  const [ascending, setAscending] = useState(true)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<number[]>([])
  const [bulkStatus, setBulkStatus] = useState(statuses[2])
  const [confirmBulk, setConfirmBulk] = useState(false)
  const [activeId, setActiveId] = useState<number | null>(null)
  const [editor, setEditor] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState<Item>(() =>
    initialItems[0]
      ? { ...initialItems[0] }
      : {
          id: 0,
          name: "",
          email: "",
          owner: owners[0] ?? "",
          status: statuses[0],
          note: "",
        },
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [failSave, setFailSave] = useState(false)
  const [saveError, setSaveError] = useState("")
  const [screen, setScreen] = useState<Screen>("ready")
  const [message, setMessage] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const screenTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const detailOpener = useRef<HTMLElement | null>(null)
  const editorOpener = useRef<HTMLElement | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)
  const emailInput = useRef<HTMLInputElement>(null)
  const active = items.find((item) => item.id === activeId)
  const filtered = items
    .filter(
      (item) =>
        \`\${item.name} \${item.email} \${item.owner}\`
          .toLowerCase()
          .includes(query.trim().toLowerCase()) &&
        (status === "All" || item.status === status) &&
        (owner === "All" || item.owner === owner),
    )
    .sort((a, b) => (ascending ? a.id - b.id : b.id - a.id))
  const pages = Math.max(1, Math.ceil(filtered.length / 5))
  const currentPage = Math.min(page, pages)
  const visible = filtered.slice((currentPage - 1) * 5, currentPage * 5)
  const allChecked =
    visible.length > 0 && visible.every((item) => selected.includes(item.id))
  const someChecked = visible.some((item) => selected.includes(item.id))

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
      if (screenTimer.current) clearTimeout(screenTimer.current)
    },
    [],
  )

  function announce(text: string) {
    setMessage(text)
    notify(text)
  }
  function resetFilters() {
    setQuery("")
    setStatus("All")
    setOwner("All")
    setPage(1)
    setSelected([])
  }
  function filterChanged() {
    setPage(1)
    setSelected([])
    setMessage("")
  }
  function changeScreen(value: Screen) {
    if (screenTimer.current) clearTimeout(screenTimer.current)
    setScreen(value)
    setSelected([])
    setMessage("")
    if (value === "loading")
      screenTimer.current = setTimeout(() => {
        setScreen("ready")
        setMessage("List loaded.")
      }, 1200)
  }
  function openEditor(item?: Item) {
    editorOpener.current = document.activeElement as HTMLElement
    setEditingId(item?.id ?? null)
    setDraft(
      item
        ? { ...item }
        : {
            id: 0,
            name: "",
            email: "",
            owner: owners[0],
            status: statuses[0],
            note: "",
          },
    )
    setErrors({})
    setSaveError("")
    setEditor(true)
  }
  useEffect(() => {
    if (readOnly) {
      if (timer.current) clearTimeout(timer.current)
      setSaving(false)
    }
  }, [readOnly])
  function save(event: React.FormEvent) {
    event.preventDefault()
    if (saving || storageInvalid) return
    const next: Record<string, string> = {}
    if (!draft.name.trim()) next.name = \`\${noun} Enter a name.\`
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email))
      next.email = "Enter a valid email."
    setErrors(next)
    setSaveError("")
    if (Object.keys(next).length) {
      ;(next.name ? nameInput : emailInput).current?.focus()
      return
    }
    setSaving(true)
    timer.current = setTimeout(() => {
      setSaving(false)
      if (failSave) {
        setSaveError(
          "Could not save. Input is preserved. Turn off simulated save failure and retry.",
        )
        return
      }
      const id = editingId ?? Math.max(0, ...items.map((item) => item.id)) + 1
      const saved = {
        ...draft,
        id,
        name: draft.name.trim(),
        email: draft.email.trim(),
      }
      const nextItems =
        editingId === null
          ? [saved, ...items]
          : items.map((item) => (item.id === editingId ? saved : item))
      if (!storage.commit(nextItems)) {
        setSaveError(
          "Could not save in the browser. Input is preserved. Check storage permissions and available space, then save again.",
        )
        return
      }
      setEditor(false)
      if (editingId === null) {
        resetFilters()
        setAscending(false)
        setScreen("ready")
      }
      announce(
        \`\${saved.name} \${editingId === null ? "Add" : "Save changes"} Completed\`,
      )
    }, 650)
  }
  function bulkApply() {
    const count = selected.length
    if (
      storageInvalid ||
      !storage.commit(
        items.map((item) =>
          selected.includes(item.id) ? { ...item, status: bulkStatus } : item,
        ),
      )
    )
      return
    setSelected([])
    setConfirmBulk(false)
    announce(\`\${count} items \${noun}status to \${bulkStatus}has been changed to.\`)
  }

  function resetData() {
    if (readOnly || saving || !storage.reset()) return false
    if (screenTimer.current) clearTimeout(screenTimer.current)
    resetFilters()
    setAscending(true)
    setActiveId(null)
    setEditor(false)
    setConfirmBulk(false)
    setScreen("ready")
    setSaveError("")
    setFailSave(false)
    announce(noun + " Sample data reset.")
    return true
  }

  return (
    <section
      className="sul-workbench-workspace"
      aria-label={\`\${noun} Management screen\`}
    >
      <header className="sul-workbench-header">
        <div>
          <span className="sul-workbench-eyebrow">
            ACME / {customer ? "RELATIONSHIPS" : "WORKSPACE"}
          </span>
          <h2>
            {noun} Manage {screen !== "denied" && <span>{items.length}</span>}
          </h2>
          <p>
            {customer
              ? "From first meeting to next collaboration, one place for the relationship."
              : "Find the team's next tasks and organize progress together."}
          </p>
        </div>
        <Button
          onClick={() => openEditor()}
          disabled={
            screen === "denied" || screen === "loading" || storageInvalid
          }
        >
          <Plus />
          {noun} Add
        </Button>
      </header>
      <LocalStorageBar
        label={noun}
        storage={storage}
        onReset={resetData}
        disabled={saving || readOnly || screen === "denied"}
      />
      <details className="sul-workbench-state-tools">
        <summary>
          <SlidersHorizontal size={14} />
          Explore screen states
        </summary>
        <div>
          <label>
            List state
            <Select
              value={encodeSelectValue(screen)}
              onValueChange={(selectedValue) =>
                changeScreen(decodeSelectValue(selectedValue) as Screen)
              }
            >
              <SelectTrigger aria-label="List state">
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                position="popper"
                collisionPadding={16}
              >
                <SelectItem value={encodeSelectValue("ready")}>
                  Normal list
                </SelectItem>
                <SelectItem value={encodeSelectValue("loading")}>
                  Recovery after loading
                </SelectItem>
                <SelectItem value={encodeSelectValue("empty")}>
                  First use · No data
                </SelectItem>
                <SelectItem value={encodeSelectValue("error")}>
                  Loading error
                </SelectItem>
                <SelectItem value={encodeSelectValue("denied")}>
                  Insufficient permissions
                </SelectItem>
              </SelectContent>
            </Select>
          </label>
          <label className="sul-workbench-check">
            <Checkbox
              checked={failSave}
              onCheckedChange={(checked) => setFailSave(checked === true)}
            />
            Simulate save failure
          </label>
          <small>Saved sample data is retained when the status changes.</small>
        </div>
      </details>
      {screen !== "denied" && (
        <div className="sul-workbench-stats">
          <div>
            <span>All {noun}</span>
            <strong>{items.length.toString().padStart(2, "0")}</strong>
          </div>
          <div>
            <span>{statuses[0]}</span>
            <strong>
              {items
                .filter((item) => item.status === statuses[0])
                .length.toString()
                .padStart(2, "0")}
            </strong>
          </div>
          <div>
            <span>{statuses[2]}</span>
            <strong>
              {items
                .filter((item) => item.status === statuses[2])
                .length.toString()
                .padStart(2, "0")}
            </strong>
          </div>
        </div>
      )}
      <div
        className="sul-workbench-feedback"
        role="status"
        aria-live="polite"
      >
        {message && (
          <>
            <Check size={14} />
            {message}
          </>
        )}
      </div>
      {screen === "ready" && (
        <>
          <div className="sul-workbench-filters">
            <label className="sul-workbench-search">
              <Search size={15} />
              <span className="sr-only">{noun} Search</span>
              <Input
                ref={searchInput}
                aria-label={\`\${noun} Search\`}
                placeholder="Search name, email, or owner"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  filterChanged()
                }}
              />
            </label>
            <label>
              Status
              <Select
                value={encodeSelectValue(status)}
                onValueChange={(selectedValue) => {
                  setStatus(decodeSelectValue(selectedValue))
                  filterChanged()
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  collisionPadding={16}
                >
                  <SelectItem value={encodeSelectValue("All")}>
                    All
                  </SelectItem>
                  {statuses.map((value) => (
                    <SelectItem
                      key={value}
                      value={encodeSelectValue(value)}
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label>
              Owner
              <Select
                value={encodeSelectValue(owner)}
                onValueChange={(selectedValue) => {
                  setOwner(decodeSelectValue(selectedValue))
                  filterChanged()
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  collisionPadding={16}
                >
                  <SelectItem value={encodeSelectValue("All")}>
                    All
                  </SelectItem>
                  {owners.map((value) => (
                    <SelectItem
                      key={value}
                      value={encodeSelectValue(value)}
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <Button
              size="sm"
              variant="ghost"
              onClick={resetFilters}
            >
              <RefreshCw />
              Reset filters
            </Button>
          </div>
          {selected.length > 0 && (
            <div
              className="sul-workbench-bulk"
              aria-label="Bulk actions"
            >
              <strong>{selected.length} selected</strong>
              <label
                className="sr-only"
                htmlFor={uid + "-bulk-status"}
              >
                New status
              </label>
              <Select
                value={encodeSelectValue(bulkStatus)}
                onValueChange={(selectedValue) =>
                  setBulkStatus(decodeSelectValue(selectedValue))
                }
              >
                <SelectTrigger id={uid + "-bulk-status"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  collisionPadding={16}
                >
                  {statuses.map((value) => (
                    <SelectItem
                      key={value}
                      value={encodeSelectValue(value)}
                    >
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                size="sm"
                disabled={storageInvalid}
                onClick={() => setConfirmBulk(true)}
              >
                Bulk change
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSelected([])}
                aria-label="Deselect"
              >
                <X />
              </Button>
            </div>
          )}
          {filtered.length ? (
            <>
              <div className="sul-workbench-table-wrap">
                <table className="sul-workbench-table">
                  <caption className="sr-only">
                    {noun} List. Select an item's name to view its details.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        <PageCheckbox
                          checked={allChecked}
                          mixed={someChecked && !allChecked}
                          onChange={() =>
                            setSelected((previous) =>
                              allChecked
                                ? previous.filter(
                                    (id) =>
                                      !visible.some((item) => item.id === id),
                                  )
                                : Array.from(
                                    new Set([
                                      ...previous,
                                      ...visible.map((item) => item.id),
                                    ]),
                                  ),
                            )
                          }
                        />
                      </th>
                      <th
                        scope="col"
                        aria-sort={ascending ? "ascending" : "descending"}
                      >
                        <button
                          aria-label={\`\${noun} Registration order \${ascending ? "Newest first" : "Oldest first"} Sort\`}
                          onClick={() => {
                            setAscending(!ascending)
                            setPage(1)
                          }}
                        >
                          {noun}
                          <small>Registration order</small>
                          <ArrowDownUp size={13} />
                          <span className="sr-only">
                            Registration order{" "}
                            {ascending ? "Newest first" : "Oldest first"} Sort
                          </span>
                        </button>
                      </th>
                      <th scope="col">Status</th>
                      <th scope="col">Owner</th>
                      <th scope="col">Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((item) => (
                      <tr
                        key={item.id}
                        data-selected={selected.includes(item.id)}
                      >
                        <td>
                          <Checkbox
                            aria-label={\`\${item.name} Select\`}
                            checked={selected.includes(item.id)}
                            onCheckedChange={() =>
                              setSelected((previous) =>
                                previous.includes(item.id)
                                  ? previous.filter((id) => id !== item.id)
                                  : [...previous, item.id],
                              )
                            }
                          />
                        </td>
                        <td>
                          <button
                            className="sul-workbench-item-name"
                            onClick={(event) => {
                              detailOpener.current = event.currentTarget
                              setActiveId(item.id)
                            }}
                          >
                            <span className="sul-workbench-item-icon">
                              {customer ? (
                                <Users size={15} />
                              ) : (
                                <Folder size={15} />
                              )}
                            </span>
                            <span>
                              {item.name}
                              <small>
                                #{String(item.id).padStart(3, "0")} ·{" "}
                                {customer ? "Partner" : "Design team"}
                              </small>
                            </span>
                            <ChevronRight size={14} />
                          </button>
                        </td>
                        <td>
                          <span
                            className={\`sul-workbench-status \${item.status === statuses[2] ? "is-complete" : ""}\`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>{item.owner}</td>
                        <td>{item.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <footer className="sul-workbench-pagination">
                <span>
                  Total {filtered.length} of {(currentPage - 1) * 5 + 1}–
                  {Math.min(currentPage * 5, filtered.length)}{" "}
                  <small>Selection persists across pages.</small>
                </span>
                <nav aria-label={\`\${noun} Page\`}>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                  >
                    <ChevronLeft />
                  </Button>
                  <span aria-live="polite">
                    {currentPage} / {pages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Next page"
                    disabled={currentPage === pages}
                    onClick={() => setPage(currentPage + 1)}
                  >
                    <ChevronRight />
                  </Button>
                </nav>
              </footer>
            </>
          ) : (
            <div className="sul-workbench-empty">
              <Search />
              <h3>matching the search criteria {noun}is not available.</h3>
              <p>Try changing the search text, status, or owner.</p>
              <Button
                variant="outline"
                onClick={resetFilters}
              >
                Clear search filters
              </Button>
            </div>
          )}
        </>
      )}
      {screen !== "ready" && (
        <div
          className="sul-workbench-empty"
          role={screen === "error" ? "alert" : "status"}
          aria-busy={screen === "loading"}
        >
          {screen === "loading" ? (
            <>
              <Loader2 className="animate-spin" />
              <h3>Loading the list.</h3>
              <div
                className="sul-workbench-skeleton"
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </div>
            </>
          ) : screen === "empty" ? (
            <>
              <Folder />
              <h3>First {noun}try adding it.</h3>
              <p>Bring shared team information into one place.</p>
              <Button
                disabled={storageInvalid}
                onClick={() => openEditor()}
              >
                <Plus />
                {noun} Add
              </Button>
              <Button
                variant="ghost"
                onClick={() => changeScreen("ready")}
              >
                View existing list
              </Button>
            </>
          ) : screen === "error" ? (
            <>
              <RefreshCw />
              <h3>Could not load the list.</h3>
              <p>Check your connection and try again.</p>
              <Button onClick={() => changeScreen("loading")}>Retry</Button>
            </>
          ) : (
            <>
              <ShieldCheck />
              <h3>You do not have access to this screen.</h3>
              <p>Ask your workspace administrator for access.</p>
              <Button
                variant="outline"
                onClick={() => changeScreen("ready")}
              >
                Preview as administrator
              </Button>
            </>
          )}
        </div>
      )}
      <p className="sul-workbench-disclaimer">
        Sample data · Check the storage notice above for scope. Filter changes clear selection.
      </p>

      <Sheet
        open={!!active}
        onOpenChange={(open) => {
          if (!open) setActiveId(null)
        }}
      >
        <SheetContent
          className="sul-workbench-sheet"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            detailOpener.current?.focus()
          }}
        >
          <SheetHeader>
            <span className="sul-workbench-eyebrow">{noun} Details</span>
            <SheetTitle>{active?.name}</SheetTitle>
            <SheetDescription>
              Review and edit the details, then compare the result in the list.
            </SheetDescription>
          </SheetHeader>
          {active && (
            <div className="sul-workbench-sheet-body">
              <span className="sul-workbench-status">{active.status}</span>
              <dl>
                <div>
                  <dt>Owner</dt>
                  <dd>{active.owner}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{active.email}</dd>
                </div>
                <div>
                  <dt>Description</dt>
                  <dd>{active.note || "No description has been added."}</dd>
                </div>
              </dl>
              <h3>Recent activity</h3>
              <p>
                {active.owner}updated this {noun}is responsible for.
              </p>
            </div>
          )}
          <SheetFooter>
            <Button
              id={uid + "-sul-workbench-edit-trigger"}
              disabled={storageInvalid}
              onClick={() => active && openEditor(active)}
            >
              Edit information
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              onClick={() => setActiveId(null)}
            >
              Return to list
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Dialog
        open={editor}
        onOpenChange={(open) => {
          if (!saving) setEditor(open)
        }}
      >
        <DialogContent
          className="sul-workbench-editor"
          showCloseButton={!saving}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            editorOpener.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {noun} {editingId === null ? "Add" : "Edit information"}
            </DialogTitle>
            <DialogDescription>
              The list updates only after saving. Cancel discards changes.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={save}
            noValidate
            aria-busy={saving}
          >
            <fieldset disabled={saving || storageInvalid}>
              <Field
                id={uid + "-sul-workbench-name"}
                label={\`\${noun} Name\`}
                error={errors.name}
              >
                <Input
                  ref={nameInput}
                  id={uid + "-sul-workbench-name"}
                  value={draft.name}
                  maxLength={120}
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? uid + "-sul-workbench-name-error" : undefined
                  }
                  onChange={(event) => {
                    setDraft({ ...draft, name: event.target.value })
                    setErrors({ ...errors, name: "" })
                  }}
                />
              </Field>
              <Field
                id={uid + "-sul-workbench-email"}
                label="Contact email"
                error={errors.email}
              >
                <Input
                  ref={emailInput}
                  id={uid + "-sul-workbench-email"}
                  type="email"
                  maxLength={254}
                  value={draft.email}
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email
                      ? uid + "-sul-workbench-email-error"
                      : undefined
                  }
                  onChange={(event) => {
                    setDraft({ ...draft, email: event.target.value })
                    setErrors({ ...errors, email: "" })
                  }}
                />
              </Field>
              <div className="sul-workbench-field-pair">
                <Field
                  id={uid + "-sul-workbench-owner"}
                  label="Owner"
                >
                  <Select
                    value={encodeSelectValue(draft.owner)}
                    onValueChange={(selectedValue) =>
                      setDraft({
                        ...draft,
                        owner: decodeSelectValue(selectedValue),
                      })
                    }
                  >
                    <SelectTrigger id={uid + "-sul-workbench-owner"}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      collisionPadding={16}
                    >
                      {owners.map((value) => (
                        <SelectItem
                          key={value}
                          value={encodeSelectValue(value)}
                        >
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field
                  id={uid + "-sul-workbench-status"}
                  label="Status"
                >
                  <Select
                    value={encodeSelectValue(draft.status)}
                    onValueChange={(selectedValue) =>
                      setDraft({
                        ...draft,
                        status: decodeSelectValue(selectedValue),
                      })
                    }
                  >
                    <SelectTrigger id={uid + "-sul-workbench-status"}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      collisionPadding={16}
                    >
                      {statuses.map((value) => (
                        <SelectItem
                          key={value}
                          value={encodeSelectValue(value)}
                        >
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field
                id={uid + "-sul-workbench-note"}
                label="Description"
              >
                <Textarea
                  id={uid + "-sul-workbench-note"}
                  value={draft.note}
                  maxLength={500}
                  rows={3}
                  onChange={(event) =>
                    setDraft({ ...draft, note: event.target.value })
                  }
                />
              </Field>
            </fieldset>
            {saveError && (
              <div
                className="sul-workbench-save-error"
                role="alert"
              >
                <p>{saveError}</p>
                <label className="sul-workbench-check">
                  <Checkbox
                    checked={failSave}
                    onCheckedChange={(checked) => setFailSave(checked === true)}
                  />
                  Simulate save failure
                </label>
              </div>
            )}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={saving}
                onClick={() => setEditor(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={saving || storageInvalid}
              >
                {saving ? <Loader2 className="animate-spin" /> : <Check />}
                {saving ? "Saving…" : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={confirmBulk}
        onOpenChange={setConfirmBulk}
      >
        <DialogContent
          className="sul-workbench-confirm"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            searchInput.current?.focus()
          }}
        >
          <DialogHeader>
            <DialogTitle>
              {selected.length} items {noun}change its status?
            </DialogTitle>
            <DialogDescription>
              to all selected items {bulkStatus} will be applied, including items selected on other pages.
            </DialogDescription>
          </DialogHeader>
          {storage.condition === "unavailable" && (
            <p
              role="alert"
              className="sul-workbench-save-error"
            >
              Could not save the status. Selection is preserved. Check storage and apply again.
            </p>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmBulk(false)}
            >
              Cancel
            </Button>
            <Button
              disabled={storageInvalid}
              onClick={bulkApply}
            >
              Apply status change
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

export type TeamSettings = {
  name: string
  email: string
  digest: boolean
  mentions: boolean
  role: string
}

export function validTeam(value: unknown): value is TeamSettings {
  if (!value || typeof value !== "object") return false
  const team = value as Record<string, unknown>
  return (
    typeof team.name === "string" &&
    team.name.trim().length > 0 &&
    team.name.length <= 60 &&
    typeof team.email === "string" &&
    team.email.length <= 254 &&
    /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(team.email) &&
    typeof team.digest === "boolean" &&
    typeof team.mentions === "boolean" &&
    (team.role === "Editor" || team.role === "Viewer")
  )
}

export type TeamWorkspaceProps = WorkbenchOptions & {
  initialTeam: TeamSettings
  notify?: (message: string) => void
}
export function TeamWorkspace({
  initialTeam,
  storageKey = null,
  readOnly = false,
  notify = () => {},
}: TeamWorkspaceProps) {
  const uid = useId()
  const storage = useLocalDocument(
    storageKey,
    () => ({ ...initialTeam }),
    validTeam,
  )
  const saved = storage.value
  const storageInvalid = storage.condition === "invalid" || readOnly
  const [draft, setDraft] = useState(saved)
  const [tab, setTab] = useState("general")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  const [fail, setFail] = useState(false)
  const [readonly, setReadonly] = useState(false)
  const [message, setMessage] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const name = useRef<HTMLInputElement>(null)
  const email = useRef<HTMLInputElement>(null)
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function update(next: Partial<TeamSettings>) {
    setDraft((previous) => ({ ...previous, ...next }))
    setMessage("")
    setError("")
  }
  useEffect(() => {
    if (readOnly) {
      if (timer.current) clearTimeout(timer.current)
      setSaving(false)
    }
  }, [readOnly])
  function save(event: React.FormEvent) {
    event.preventDefault()
    if (readonly || saving || storageInvalid) return
    if (!draft.name.trim() || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email)) {
      setError("Enter a team name and valid contact email.")
      setTab("general")
      requestAnimationFrame(() =>
        (draft.name.trim() ? email : name).current?.focus(),
      )
      return
    }
    setError("")
    setMessage("")
    setSaving(true)
    timer.current = setTimeout(() => {
      setSaving(false)
      if (fail) {
        setError(
          "Could not save. Input is preserved. Disable simulated save failure and try again.",
        )
        return
      }
      const next = {
        ...draft,
        name: draft.name.trim(),
        email: draft.email.trim(),
      }
      if (!storage.commit(next)) {
        setError(
          "Could not save in the browser. Input is preserved. Check the storage environment and try saving again.",
        )
        return
      }
      setDraft(next)
      setMessage("Workspace settings saved.")
      notify("Workspace settings saved")
    }, 650)
  }
  function resetData() {
    if (readOnly || saving || !storage.reset()) return false
    setDraft({ ...initialTeam })
    setError("")
    setFail(false)
    setTab("general")
    setMessage("Team settings sample data reset.")
    notify("Team settings sample data reset")
    return true
  }
  return (
    <section
      className="sul-workbench-workspace sul-workbench-team"
      aria-label="Team workspace screen"
    >
      <header className="sul-workbench-header">
        <div>
          <span className="sul-workbench-eyebrow">ACME / PREFERENCES</span>
          <h2>Team workspace</h2>
          <p>Adjust the environment shared by you and your team.</p>
        </div>
        <span className="sul-workbench-status">
          <ShieldCheck size={13} />
          {readonly || readOnly ? "Viewer" : "Administrator"}
        </span>
      </header>
      <LocalStorageBar
        label="Team settings"
        storage={storage}
        onReset={resetData}
        disabled={readonly || saving || readOnly}
      />
      <details className="sul-workbench-state-tools">
        <summary>
          <SlidersHorizontal size={14} />
          Explore screen states
        </summary>
        <div>
          <label className="sul-workbench-check">
            <Checkbox
              checked={readonly || readOnly}
              disabled={saving || readOnly}
              onCheckedChange={(checked) => {
                setReadonly(checked === true)
                setError("")
                setMessage("")
              }}
            />
            Read-only permissions
          </label>
          <label className="sul-workbench-check">
            <Checkbox
              checked={fail}
              disabled={saving}
              onCheckedChange={(checked) => setFail(checked === true)}
            />
            Simulate save failure
          </label>
        </div>
      </details>
      {(readonly || readOnly) && (
        <p
          className="sul-workbench-permission"
          role="status"
        >
          <ShieldCheck size={16} />
          You can view settings. Administrator access is required to change them.
        </p>
      )}
      <form
        onSubmit={save}
        noValidate
        aria-busy={saving}
      >
        <Tabs
          value={tab}
          onValueChange={setTab}
        >
          <TabsList
            className="sul-workbench-team-tabs"
            aria-label="Workspace settings"
          >
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="members">Members and permissions</TabsTrigger>
          </TabsList>
          <TabsContent
            value="general"
            className="sul-workbench-settings-panel"
          >
            <h3>Workspace information</h3>
            <p>Set a recognizable name and contact details for your team.</p>
            <Field
              id={uid + "-team-name"}
              label="Team name"
            >
              <Input
                ref={name}
                id={uid + "-team-name"}
                disabled={readonly || saving || storageInvalid}
                maxLength={60}
                value={draft.name}
                aria-invalid={!!error && !draft.name.trim()}
                aria-describedby={error ? uid + "-team-error" : undefined}
                onChange={(event) => update({ name: event.target.value })}
              />
            </Field>
            <Field
              id={uid + "-team-email"}
              label="Contact email"
            >
              <Input
                ref={email}
                id={uid + "-team-email"}
                maxLength={254}
                disabled={readonly || saving || storageInvalid}
                type="email"
                value={draft.email}
                aria-invalid={
                  !!error && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email)
                }
                aria-describedby={error ? uid + "-team-error" : undefined}
                onChange={(event) => update({ email: event.target.value })}
              />
            </Field>
          </TabsContent>
          <TabsContent
            value="notifications"
            className="sul-workbench-settings-panel"
          >
            <h3>Only the updates you need, delivered your way.</h3>
            <p>Changes are applied only when you press Save below.</p>
            <label
              className="sul-workbench-switch-row"
              htmlFor={uid + "-team-digest"}
            >
              <span>
                Weekly summary
                <small>Receive a weekly summary of team progress.</small>
              </span>
              <Switch
                id={uid + "-team-digest"}
                checked={draft.digest}
                disabled={readonly || saving || storageInvalid}
                onCheckedChange={(value) => update({ digest: value })}
              />
            </label>
            <label
              className="sul-workbench-switch-row"
              htmlFor={uid + "-team-mentions"}
            >
              <span>
                Mention notifications<small>Receive notifications for conversations that mention me.</small>
              </span>
              <Switch
                id={uid + "-team-mentions"}
                checked={draft.mentions}
                disabled={readonly || saving || storageInvalid}
                onCheckedChange={(value) => update({ mentions: value })}
              />
            </label>
          </TabsContent>
          <TabsContent
            value="members"
            className="sul-workbench-settings-panel"
          >
            <h3>People we work with</h3>
            <p>
              Administrators change team settings, editors modify tasks, and viewers have read-only access.
            </p>
            <div className="sul-workbench-member">
              <span className="sul-workbench-member-avatar">JK</span>
              <span>
                <strong>Jiwoo Kim · Me</strong>
                <small>jiwoo@example.com</small>
              </span>
              <span className="sul-workbench-status">Administrator</span>
            </div>
            <div className="sul-workbench-member">
              <span className="sul-workbench-member-avatar">SH</span>
              <span>
                <strong>Harin Seo</strong>
                <small>harin@example.com</small>
              </span>
              <label>
                <span className="sr-only">Harin Seo role</span>
                <Select
                  disabled={readonly || saving || storageInvalid}
                  value={encodeSelectValue(draft.role)}
                  onValueChange={(selectedValue) =>
                    update({ role: decodeSelectValue(selectedValue) })
                  }
                >
                  <SelectTrigger aria-label="Harin Seo role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    collisionPadding={16}
                  >
                    <SelectItem value={encodeSelectValue("Editor")}>
                      Editor
                    </SelectItem>
                    <SelectItem value={encodeSelectValue("Viewer")}>
                      Viewer
                    </SelectItem>
                  </SelectContent>
                </Select>
              </label>
            </div>
          </TabsContent>
        </Tabs>
        {error && (
          <p
            className="sul-workbench-save-error"
            id={uid + "-team-error"}
            role="alert"
          >
            {error}
          </p>
        )}
        <p
          className="sul-workbench-feedback"
          role="status"
          aria-live="polite"
        >
          {message && (
            <>
              <Check size={14} />
              {message}
            </>
          )}
        </p>
        <footer className="sul-workbench-settings-footer">
          <span>
            {dirty
              ? "There are unsaved changes."
              : storage.condition === "saved"
                ? "All changes saved."
                : storage.condition === "memory" && storage.savedAt
                  ? "Applied in this screen's memory."
                  : "Sample data · Not saved yet."}
          </span>
          <div>
            <Button
              type="button"
              variant="outline"
              disabled={!dirty || saving || readonly || storageInvalid}
              onClick={() => {
                setDraft(saved)
                setError("")
                setMessage("Changes discarded.")
              }}
            >
              Cancel changes
            </Button>
            <Button
              type="submit"
              disabled={!dirty || saving || readonly || storageInvalid}
            >
              {saving ? <Loader2 className="animate-spin" /> : <Check />}
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </footer>
      </form>
      <p className="sul-workbench-disclaimer">
        Check the storage notice above for scope. No actual notifications are sent or server-side member roles changed.
      </p>
    </section>
  )
}
`,ee=`"use client"
import type { ReactNode } from "react"
import { FieldError } from "@/components/ui/field"
export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="sul-workbench-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </div>
  )
}
`,te=`import { useState } from "react"
import { Check, HardDrive, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { LocalDocument } from "./workbench-document"

type StorageSummary = Pick<LocalDocument<unknown>, "condition" | "savedAt">

export function LocalStorageBar({
  label,
  storage,
  onReset,
  disabled = false,
}: {
  label: string
  storage: StorageSummary
  onReset: () => boolean
  disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(false)
  const problem =
    storage.condition === "unavailable" || storage.condition === "invalid"
  const time = storage.savedAt
    ? new Date(storage.savedAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : ""
  return (
    <div className={\`sul-workbench-storage \${problem ? "has-problem" : ""}\`}>
      <div
        role={problem ? "alert" : "status"}
        aria-live="polite"
      >
        {storage.condition === "saved" ? (
          <Check size={15} />
        ) : (
          <HardDrive size={15} />
        )}
        <span>
          {storage.condition === "memory" ? (
            <>
              <strong>Retained only in this screen's memory.</strong>
              <small>
                Resets on reload or unmount. Nothing is sent to a server.
              </small>
            </>
          ) : storage.condition === "saved" ? (
            <>
              <strong>Saved in this browser</strong>
              <small>Last saved {time} · Retained after reload.</small>
            </>
          ) : storage.condition === "invalid" ? (
            <>
              <strong>Could not validate saved data.</strong>
              <small>
                Showing sample data. The original saved value is preserved; saving is paused until reset.
              </small>
            </>
          ) : storage.condition === "unavailable" ? (
            <>
              <strong>Browser storage is unavailable.</strong>
              <small>
                Existing data and input are preserved. Check storage permission and available space, then press Save again.
              </small>
            </>
          ) : (
            <>
              <strong>Starts with sample data.</strong>
              <small>Saved changes persist in this browser.</small>
            </>
          )}
        </span>
      </div>
      <Dialog
        open={open}
        onOpenChange={(value) => {
          setOpen(value)
          setError(false)
        }}
      >
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            disabled={disabled}
          >
            <RefreshCw />
            Reset sample data
          </Button>
        </DialogTrigger>
        <DialogContent className="sul-workbench-reset">
          <DialogHeader>
            <DialogTitle>{label} Reset the data?</DialogTitle>
            <DialogDescription>
              In the current storage scope, {label} Restore the default sample data. Unsaved input on this screen will also be cleared; other product screens, favorites, and theme are preserved. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {error && (
            <p
              role="alert"
              className="sul-workbench-save-error"
            >
              Could not save the reset. Existing data is preserved. Check browser storage permissions and free space, then retry.
            </p>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (onReset()) setOpen(false)
                else setError(true)
              }}
            >
              Confirm reset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
`,ne=`import { useState } from "react"

type Condition = "empty" | "saved" | "unavailable" | "invalid" | "memory"
type DocumentState<T> = {
  data: T
  condition: Condition
  savedAt: string | null
}
type Envelope<T> = { schemaVersion: 1; savedAt: string; data: T }

export type LocalDocument<T> = {
  value: T
  condition: Condition
  savedAt: string | null
  commit: (data: T) => boolean
  reset: () => boolean
}

// Read-only initialization: never overwrite a missing, unreadable or newer document.
function read<T>(
  key: string | null,
  fallback: () => T,
  valid: (value: unknown) => value is T,
): DocumentState<T> {
  if (key === null)
    return { data: fallback(), condition: "memory", savedAt: null }
  let raw: string | null
  try {
    raw = localStorage.getItem(key)
  } catch {
    return { data: fallback(), condition: "unavailable", savedAt: null }
  }
  if (raw === null)
    return { data: fallback(), condition: "empty", savedAt: null }
  try {
    if (raw.length > 2_000_000) throw new Error("Document too large")
    const document: unknown = JSON.parse(raw)
    if (!document || typeof document !== "object")
      throw new Error("Invalid document")
    const record = document as Record<string, unknown>
    if (
      record.schemaVersion !== 1 ||
      typeof record.savedAt !== "string" ||
      !Number.isFinite(Date.parse(record.savedAt)) ||
      !valid(record.data)
    )
      throw new Error("Invalid schema")
    return { data: record.data, condition: "saved", savedAt: record.savedAt }
  } catch {
    return { data: fallback(), condition: "invalid", savedAt: null }
  }
}

export function useLocalDocument<T>(
  key: string | null,
  initial: () => T,
  valid: (value: unknown) => value is T,
): LocalDocument<T> {
  key = key === null ? null : key + ":en"
  const [state, setState] = useState(() => read(key, initial, valid))

  function persist(data: T, replacing = false) {
    if ((!replacing && state.condition === "invalid") || !valid(data))
      return false
    if (key === null) {
      setState({ data, condition: "memory", savedAt: new Date().toISOString() })
      return true
    }
    const document: Envelope<T> = {
      schemaVersion: 1,
      savedAt: new Date().toISOString(),
      data,
    }
    try {
      // Only acknowledge the change after the browser accepts the complete document.
      localStorage.setItem(key, JSON.stringify(document))
    } catch {
      setState((previous) => ({
        ...previous,
        condition: previous.condition === "invalid" ? "invalid" : "unavailable",
      }))
      return false
    }
    setState({ data, condition: "saved", savedAt: document.savedAt })
    return true
  }

  return {
    value: state.data,
    condition: state.condition,
    savedAt: state.savedAt,
    commit: (data) => persist(data),
    reset: () => persist(initial(), true),
  }
}
`,re=`/** Internal Radix Select values cannot be empty. Keep public state and callbacks raw. */
const prefix = "sul:"
export function encodeSelectValue(
  value: string | number | null | undefined,
): string {
  return prefix + String(value ?? "")
}
export function decodeSelectValue(value: string): string {
  return value.startsWith(prefix) ? value.slice(prefix.length) : value
}
`,ie=`.sul-workbench-workspace {
  container-type: inline-size;
  background: var(--card);
  color: var(--foreground);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  overflow: clip;
  text-align: left;
  width: 100%;
  min-width: 0;
}

.sul-workbench-header {
  padding: var(--space-26);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-18);
}

.sul-workbench-eyebrow {
  font-size: var(--font-9);
  letter-spacing: var(--font-1_6);
  color: var(--primary);
}

.sul-workbench-header h2 {
  font-size: var(--font-24);
  font-weight: 650;
  margin: var(--space-8) 0;
  letter-spacing: calc(var(--font-0_8) * -1);
}

.sul-workbench-header h2 > span {
  font-size: var(--font-12);
  font-weight: 500;
  vertical-align: middle;
  color: var(--muted-foreground);
  background: var(--muted);
  border-radius: calc(var(--radius) * 5 / 8);
  padding: var(--space-4) var(--space-7);
  margin-left: var(--space-6);
}

.sul-workbench-header p,
.sul-workbench-settings-panel > p {
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
  margin: 0;
}

.sul-workbench-header > button {
  flex-shrink: 0;
}

.sul-workbench-state-tools {
  border-top: var(--theme-border-width) solid var(--border);
  border-bottom: var(--theme-border-width) solid var(--border);
  background: var(--sidebar);
  font-size: var(--font-11);
}

.sul-workbench-state-tools summary {
  padding: var(--space-12) var(--space-26);
  cursor: pointer;
  color: var(--muted-foreground);
}

.sul-workbench-state-tools summary svg {
  display: inline;
  vertical-align: middle;
  margin: 0 var(--space-6);
}

.sul-workbench-state-tools > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-16);
  padding: 0 var(--space-26) var(--space-18);
}

.sul-workbench-state-tools select {
  margin-left: var(--space-8);
}

.sul-workbench-state-tools small {
  color: var(--muted-foreground);
  line-height: 1.7;
}

.sul-workbench-check {
  display: inline-flex;
  align-items: center;
  gap: var(--space-7);
  font-size: var(--font-11);
}

.sul-workbench-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: var(--space-24) var(--space-26) 0;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}

.sul-workbench-stats > div {
  padding: var(--space-18);
  border-right: var(--theme-border-width) solid var(--border);
}

.sul-workbench-stats > div:last-child {
  border-right: 0;
}

.sul-workbench-stats span {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-11);
}

.sul-workbench-stats strong {
  display: block;
  font-size: var(--font-26);
  font-weight: 600;
  margin-top: var(--space-6);
  font-variant-numeric: tabular-nums;
}

.sul-workbench-feedback {
  display: flex;
  gap: var(--space-7);
  align-items: center;
  min-height: var(--space-36);
  padding: var(--space-8) var(--space-26);
  margin: 0;
  color: var(--primary);
  font-size: var(--font-11);
  line-height: 1.7;
}

.sul-workbench-feedback svg {
  flex-shrink: 0;
}

.sul-workbench-filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
  align-items: end;
  margin: 0 var(--space-26) var(--space-18);
}

.sul-workbench-filters > label:not(.sul-workbench-search) {
  display: grid;
  gap: var(--space-6);
  font-size: var(--font-10);
  color: var(--muted-foreground);
}

.sul-workbench-filters select {
  height: var(--theme-control-height);
  min-width: var(--space-90);
}

.sul-workbench-search {
  position: relative;
  flex: 1 1 var(--space-180);
  min-width: 0;
}

.sul-workbench-search > svg {
  position: absolute;
  top: var(--space-11);
  left: var(--space-10);
  color: var(--muted-foreground);
}

.sul-workbench-search input {
  padding-left: var(--space-32);
  font-size: var(--font-12);
}

.sul-workbench-bulk {
  display: flex;
  gap: var(--space-10);
  flex-wrap: wrap;
  align-items: center;
  padding: var(--space-12) var(--space-26);
  background: var(--accent);
  color: var(--primary);
  font-size: var(--font-12);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-workbench-table-wrap {
  width: 100%;
}

.sul-workbench-table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  font-size: var(--font-11);
}

.sul-workbench-table th,
.sul-workbench-table td {
  padding: var(--space-15) var(--space-10);
  border-top: var(--theme-border-width) solid var(--border);
  text-align: left;
  overflow-wrap: anywhere;
}

.sul-workbench-table th {
  background: var(--sidebar);
  color: var(--muted-foreground);
  font-weight: 500;
  font-size: var(--font-10);
}

.sul-workbench-table th:first-child,
.sul-workbench-table td:first-child {
  width: var(--space-40);
  text-align: center;
}

.sul-workbench-table th:nth-child(2) {
  width: 36%;
}

.sul-workbench-table th:nth-child(3),
.sul-workbench-table th:nth-child(4) {
  width: 13%;
}

.sul-workbench-table th button {
  display: flex;
  align-items: center;
  gap: var(--space-7);
}

.sul-workbench-table tbody tr:hover,
.sul-workbench-table tr[data-selected="true"] {
  background: var(--accent);
}

.sul-workbench-item-name {
  display: flex;
  gap: var(--space-10);
  align-items: center;
  width: 100%;
  text-align: left;
  font-weight: 600;
  line-height: 1.7;
  border-radius: calc(var(--radius) * 3 / 8);
}

.sul-workbench-item-name > span:nth-child(2) {
  min-width: 0;
}

.sul-workbench-item-name > svg:last-child {
  margin-left: auto;
  color: var(--muted-foreground);
  flex-shrink: 0;
}

.sul-workbench-item-icon {
  display: grid;
  place-items: center;
  width: var(--space-30);
  height: var(--space-30);
  background: var(--accent);
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  color: var(--primary);
  flex-shrink: 0;
}

.sul-workbench-item-name small {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-9);
  font-weight: 400;
  margin-top: var(--space-3);
}

.sul-workbench-status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-5);
  border: var(--theme-border-width) solid var(--border);
  background: var(--muted);
  font-size: var(--font-10);
  border-radius: calc(var(--radius) * 5 / 8);
  padding: var(--space-4) var(--space-7);
  line-height: 1.5;
}

.sul-workbench-status.is-complete {
  color: var(--primary);
  background: var(--accent);
}

.sul-workbench-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  border-top: var(--theme-border-width) solid var(--border);
  padding: var(--space-16) var(--space-26);
  color: var(--muted-foreground);
  font-size: var(--font-10);
}

.sul-workbench-pagination small {
  display: block;
  margin-top: var(--space-4);
  font-size: var(--font-9);
}

.sul-workbench-pagination nav {
  display: flex;
  align-items: center;
  gap: var(--space-12);
}

.sul-workbench-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-12);
  min-height: var(--space-330);
  padding: var(--space-38) var(--space-26);
  text-align: center;
}

.sul-workbench-empty > svg {
  color: var(--primary);
  width: var(--space-28);
  height: var(--space-28);
}

.sul-workbench-empty h3 {
  font-size: var(--font-17);
  font-weight: 600;
  line-height: 1.7;
  margin: var(--space-5) 0 0;
}

.sul-workbench-empty p {
  font-size: var(--font-12);
  line-height: 1.8;
  color: var(--muted-foreground);
}

.sul-workbench-skeleton {
  width: min(100%, var(--space-330));
}

.sul-workbench-skeleton i {
  display: block;
  height: var(--space-24);
  margin: var(--space-10) 0;
  border-radius: calc(var(--radius) * 4 / 8);
  background: var(--muted);
  animation: sul-workbench-pulse 1s ease-in-out infinite;
}

.sul-workbench-disclaimer {
  padding: var(--space-15) var(--space-26);
  margin: 0;
  border-top: var(--theme-border-width) solid var(--border);
  color: var(--muted-foreground);
  font-size: var(--font-10);
  line-height: 1.8;
}

.sul-workbench-sheet[data-slot="sheet-content"] {
  width: min(100%, var(--space-460));
  max-width: var(--space-460);
  overflow-y: auto;
  background: var(--card);
  color: var(--foreground);
}

.sul-workbench-sheet [data-slot="sheet-header"] {
  padding: var(--space-38) var(--space-26) var(--space-20);
  gap: var(--space-12);
}

.sul-workbench-sheet [data-slot="sheet-title"] {
  font-size: var(--font-23);
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.sul-workbench-sheet-body {
  padding: 0 var(--space-26);
}

.sul-workbench-sheet-body dl > div {
  padding: var(--space-20) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
}

.sul-workbench-sheet-body dt {
  font-size: var(--font-11);
  color: var(--muted-foreground);
  margin-bottom: var(--space-8);
}

.sul-workbench-sheet-body dd,
.sul-workbench-sheet-body p {
  font-size: var(--font-13);
  line-height: 1.9;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.sul-workbench-sheet-body h3 {
  margin-top: var(--space-24);
  font-weight: 600;
}

.sul-workbench-sheet [data-slot="sheet-footer"] {
  padding: var(--space-26);
}

.sul-workbench-editor[data-slot="dialog-content"],
.sul-workbench-confirm[data-slot="dialog-content"] {
  max-height: calc(100dvh - var(--space-32));
  width: min(calc(100% - var(--space-32)), var(--space-480));
  max-width: var(--space-480);
  overflow-y: auto;
  background: var(--card);
  color: var(--foreground);
}

.sul-workbench-editor form fieldset {
  display: grid;
  gap: var(--space-14);
  min-width: 0;
  margin-bottom: var(--space-20);
}

.sul-workbench-editor textarea:not([data-slot]) {
  width: 100%;
  resize: vertical;
  border: var(--theme-border-width) solid var(--input);
  border-radius: var(--radius);
  background: var(--card);
  color: var(--foreground);
  padding: var(--space-10);
  font: inherit;
  font-size: var(--font-13);
}

.sul-workbench-field-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-14);
}

.sul-workbench-save-error {
  padding: var(--space-12);
  margin-bottom: var(--space-16);
  border: var(--theme-border-width) solid var(--destructive);
  border-radius: var(--radius);
  color: var(--destructive);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-workbench-permission {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  padding: var(--space-15) var(--space-26);
  background: var(--accent);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-workbench-team-tabs {
  margin: var(--space-24) var(--space-26) 0;
}

.sul-workbench-settings-panel {
  padding: var(--space-24) var(--space-26);
  min-height: var(--space-310);
}

.sul-workbench-settings-panel h3 {
  font-size: var(--font-17);
  font-weight: 600;
  margin: 0 0 var(--space-8);
}

.sul-workbench-settings-panel .sul-workbench-field {
  max-width: var(--space-450);
  margin-top: var(--space-24);
}

.sul-workbench-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-20);
  padding: var(--space-23) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  font-size: var(--font-13);
}

.sul-workbench-switch-row small {
  display: block;
  font-size: var(--font-11);
  color: var(--muted-foreground);
  margin-top: var(--space-7);
  line-height: 1.8;
}

.sul-workbench-member {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-12);
  padding: var(--space-22) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}

.sul-workbench-member > :last-child {
  margin-left: auto;
}

.sul-workbench-member small {
  display: block;
  font-size: var(--font-10);
  color: var(--muted-foreground);
  margin-top: var(--space-5);
}

.sul-workbench-member-avatar {
  display: grid;
  place-items: center;
  width: var(--space-32);
  height: var(--space-32);
  border-radius: 50%;
  color: var(--primary);
  background: var(--accent);
}

.sul-workbench-settings-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-15);
  padding: var(--space-20) var(--space-26);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-11);
  color: var(--muted-foreground);
}

.sul-workbench-settings-footer > div {
  display: flex;
  gap: var(--space-8);
}

.sul-workbench-team > form > .sul-workbench-save-error {
  margin: 0 var(--space-26);
}

@container (max-width: 600px) {
  .sul-workbench-header {
    padding: var(--space-22) var(--space-18);
    align-items: flex-start;
    flex-direction: column;
  }

  .sul-workbench-stats {
    margin: var(--space-20) var(--space-18) 0;
  }

  .sul-workbench-stats > div {
    padding: var(--space-13);
  }

  .sul-workbench-filters {
    margin: 0 var(--space-18) var(--space-18);
  }

  .sul-workbench-search {
    flex-basis: 100%;
  }

  .sul-workbench-filters > label:not(.sul-workbench-search) {
    flex: 1;
  }

  .sul-workbench-table th:nth-child(4),
  .sul-workbench-table td:nth-child(4),
  .sul-workbench-table th:nth-child(5),
  .sul-workbench-table td:nth-child(5) {
    display: none;
  }

  .sul-workbench-table th:nth-child(2) {
    width: auto;
  }

  .sul-workbench-table th:nth-child(3) {
    width: var(--space-80);
  }

  .sul-workbench-table th,
  .sul-workbench-table td {
    padding: var(--space-14) var(--space-7);
  }

  .sul-workbench-item-icon {
    display: none;
  }

  .sul-workbench-pagination,
  .sul-workbench-bulk {
    padding: var(--space-16) var(--space-18);
  }

  .sul-workbench-state-tools summary,
  .sul-workbench-disclaimer {
    padding-left: var(--space-18);
    padding-right: var(--space-18);
  }

  .sul-workbench-state-tools > div {
    padding-left: var(--space-18);
    padding-right: var(--space-18);
  }

  .sul-workbench-state-tools select {
    margin: var(--space-8) 0 0;
    display: block;
  }

  .sul-workbench-settings-panel,
  .sul-workbench-settings-footer {
    padding: var(--space-22) var(--space-18);
  }

  .sul-workbench-team-tabs {
    margin-left: var(--space-18);
    margin-right: var(--space-18);
  }

  .sul-workbench-settings-footer > div {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sul-workbench-skeleton i,
  .sul-workbench-workspace .animate-spin,
  .sul-workbench-editor .animate-spin {
    animation: none;
  }
}

.sul-workbench-workspace summary:focus-visible,
.sul-workbench-editor textarea:not([data-slot]):focus-visible,
.sul-workbench-workspace input[type="checkbox"]:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-3);
}

.sul-workbench-storage {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-14);
  padding: var(--space-15) var(--space-26);
  border-top: var(--theme-border-width) solid var(--border);
  background: var(--sidebar);
}

.sul-workbench-storage > div[role] {
  display: flex;
  align-items: flex-start;
  gap: var(--space-9);
  flex: 1 1 var(--space-220);
  font-size: var(--font-11);
  line-height: 1.8;
}

.sul-workbench-storage > div[role] > svg {
  margin-top: var(--space-3);
  flex-shrink: 0;
  color: var(--primary);
}

.sul-workbench-storage strong {
  display: block;
  font-weight: 550;
}

.sul-workbench-storage small {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-10);
}

.sul-workbench-storage.has-problem {
  border-left: calc(var(--theme-border-width) * 3) solid var(--destructive);
}

.sul-workbench-reset[data-slot="dialog-content"] {
  width: min(calc(100% - var(--space-32)), var(--space-480));
  max-width: var(--space-480);
  max-height: calc(100dvh - var(--space-32));
  overflow-y: auto;
  background: var(--card);
  color: var(--foreground);
}

@container (max-width: 600px) {
  .sul-workbench-storage {
    padding: var(--space-16) var(--space-18);
  }
}

.sul-workbench-field {
  display: grid;
  gap: var(--space-10);
  min-width: 0;
}
.sul-workbench-field > label {
  font-size: var(--font-13);
  font-weight: 500;
  line-height: 1.7;
}
.sul-workbench-workspace button:not([role="checkbox"]):not([role="switch"]),
.sul-workbench-editor button:not([role="checkbox"]):not([role="switch"]),
.sul-workbench-sheet button,
.sul-workbench-reset button,
.sul-workbench-confirm button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-workbench-workspace button[data-size="icon"],
.sul-workbench-sheet [data-slot="sheet-close"] {
  min-width: var(--space-44);
}
.sul-workbench-editor [data-slot="dialog-close"] {
  min-width: var(--space-44);
  min-height: var(--space-44);
}
.sul-workbench-workspace input,
.sul-workbench-editor input {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-workbench-header h2,
.sul-workbench-workspace p,
.sul-workbench-workspace small,
.sul-workbench-sheet dd {
  overflow-wrap: anywhere;
}
.sul-workbench-filters [data-slot="select-trigger"],
.sul-workbench-editor [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-workbench-team-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: min(100%, var(--space-360));
  height: auto;
  padding: var(--space-4);
}
.sul-workbench-team-tabs [role="tab"] {
  min-width: 0;
  min-height: var(--space-44);
  white-space: nowrap;
  padding-inline: var(--space-8);
}
.sul-workbench-stats span {
  word-break: keep-all;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
@keyframes sul-workbench-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
`,u=[`ProjectManager`,`CustomerManager`,`TeamWorkspace`];function d(e){if(e<0||e>2)throw Error(`Unknown workflow guide: `+e);return{components:[`button`,`input`,`textarea`,`checkbox`,`select`,`switch`,`dialog`,`sheet`,`tabs`,`field`],docs:[`dialog`,`sheet`,`tabs`,`select`],summary:u[e]+`Keep all nine files together: Example.tsx, shared logic, input frame, storage notice, storage helper, select-value conversion, CSS, sample JSON, and schema. This is the same browser-storage example used in the preview.`,source:`src/components/examples/`+u[e]+`Example.tsx`,integration:`The default example uses browser storage only and sends nothing to a server. storageKey=null uses UI memory without reading or writing browser storage. Initial values apply on first display and reset; later props updates for the same account are not a server-synchronized controlled mode. Changing accountKey or resetKey rebuilds the screen and cancels pending local-save timers. resetKey does not delete saved data. For real persistence, connect workbench-document.ts read/write boundaries to your API and implement asynchronous loading, errors, and server authorization. State and role simulation buttons are local examples, not authentication.`,props:[...e<2?[[`initialItems / owners`,`readonly Item[] / readonly string[]`,`Provide stable positive-integer id, name, email, owner, status, and description. Owners not listed in owners cannot be saved. Empty lists are supported.`]]:[[`initialTeam`,`TeamSettings`,`Provide initial name, email, digest, mentions, and role (Editor/Viewer) settings.`]],[`storageKey`,`string|null`,`Default keys are separate for each example. A string sets the storage key base; null uses memory only. Use null where real-user data is unnecessary.`],[`accountKey / resetKey`,`string / string`,`Separates storage keys and screen state by account. This is not a security boundary. resetKey only reloads UI state.`],[`readOnly`,`boolean`,`Blocks additions, edits, bulk changes, and resets, and cancels pending local saves.`],[`onNotice`,`(message:string)=>void`,`Use for success/reset announcements in your application. This is not a server-persistence callback.`]].map(e=>e)}}var ae=`"use client"
import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/sidebar-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { WorkspaceLayoutProps } from "./layout-shared"
export default function SidebarLayoutExample(props: WorkspaceLayoutProps = {}) {
  return (
    <WorkspaceLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      sections={props.sections ?? sampleData.sections}
      mode="sidebar"
    />
  )
}
`,f=`"use client"
import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/top-navigation-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { WorkspaceLayoutProps } from "./layout-shared"
export default function TopNavigationLayoutExample(
  props: WorkspaceLayoutProps = {},
) {
  return (
    <WorkspaceLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      sections={props.sections ?? sampleData.sections}
      mode="top"
    />
  )
}
`,p=`"use client"
import { WorkspaceLayoutView, type WorkspaceLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/dual-navigation-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { WorkspaceLayoutProps } from "./layout-shared"
export default function DualNavigationLayoutExample(
  props: WorkspaceLayoutProps = {},
) {
  return (
    <WorkspaceLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      sections={props.sections ?? sampleData.sections}
      mode="dual"
    />
  )
}
`,oe=`"use client"
import {
  MasterDetailLayoutView,
  type MasterDetailLayoutProps,
} from "./layout-shared"
import sampleData from "@/sample-data/previews/master-detail-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { MasterDetailLayoutProps } from "./layout-shared"
export default function MasterDetailLayoutExample(
  props: MasterDetailLayoutProps = {},
) {
  return (
    <MasterDetailLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      projects={props.projects ?? sampleData.projects}
    />
  )
}
`,se=`"use client"
import { ProfileLayoutView, type ProfileLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/centered-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { ProfileLayoutProps } from "./layout-shared"
export default function CenteredLayoutExample(props: ProfileLayoutProps = {}) {
  return (
    <ProfileLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      initialValues={props.initialValues ?? sampleData.profile}
      split={false}
    />
  )
}
`,ce=`"use client"
import { ProfileLayoutView, type ProfileLayoutProps } from "./layout-shared"
import sampleData from "@/sample-data/previews/split-layout.samples.json"
export { LayoutActionError } from "./layout-shared"
export type { ProfileLayoutProps } from "./layout-shared"
export default function SplitLayoutExample(props: ProfileLayoutProps = {}) {
  return (
    <ProfileLayoutView
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
      initialValues={props.initialValues ?? sampleData.profile}
      split={true}
    />
  )
}
`,le=`"use client"

import { Layers2, Menu, PanelLeftClose, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LayoutExampleFrame } from "./LayoutExampleFrame"
import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useId, useRef, useState } from "react"

export type LayoutRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class LayoutActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function useLayoutRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: LayoutRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof LayoutActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export type LayoutScope = {
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export type LayoutCard = {
  id: string
  title: string
  description: string
  groupId?: string
}
export type LayoutSection = {
  id: string
  label: string
  description: string
  subsections: readonly { id: string; label: string }[]
  cards: readonly LayoutCard[]
}
export function layoutRecords<T extends { id: string }>(items: readonly T[]) {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      !item.id.trim() ||
      seen.has(item.id)
    )
      return false
    seen.add(item.id)
    return true
  })
}
export type WorkspaceLayoutProps = LayoutScope & {
  workspaceName?: string
  sections?: readonly LayoutSection[]
  value?: string
  onValueChange?: (id: string) => void
  onNavigate?: (sectionId: string, subsectionId?: string) => void
}
export function WorkspaceLayoutView({
  mode,
  workspaceName = "Studio Acme",
  sections = [],
  value,
  onValueChange,
  onNavigate,
  disabled = false,
}: WorkspaceLayoutProps & { mode: "sidebar" | "top" | "dual" }) {
  const items = layoutRecords(sections),
    [local, setLocal] = useState(items[0]?.id ?? ""),
    [collapsed, setCollapsed] = useState(false),
    [menu, setMenu] = useState(false),
    [sub, setSub] = useState<string | undefined>(),
    section = items.find((item) => item.id === (value ?? local)),
    subs = layoutRecords(section?.subsections ?? []),
    activeSub = subs.find((item) => item.id === sub)?.id ?? subs[0]?.id
  function select(next: string) {
    if (disabled) return
    if (value === undefined) setLocal(next)
    setSub(undefined)
    setMenu(false)
    onValueChange?.(next)
    onNavigate?.(next)
  }
  useEffect(() => {
    setMenu(false)
    setSub(undefined)
  }, [value])
  useEffect(() => {
    if (disabled) setMenu(false)
  }, [disabled])
  function navigation(rail = false) {
    return (
      <nav aria-label="Workspace menu">
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            disabled={disabled}
            aria-label={item.label}
            aria-current={section?.id === item.id ? "page" : undefined}
            onClick={() => select(item.id)}
          >
            <Layers2 aria-hidden="true" />
            {!rail && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
    )
  }
  function secondary() {
    return (
      <nav aria-label="Submenu">
        {subs.map((item) => (
          <button
            type="button"
            disabled={disabled}
            key={item.id}
            aria-current={activeSub === item.id ? "page" : undefined}
            onClick={() => {
              setSub(item.id)
              setMenu(false)
              onNavigate?.(section!.id, item.id)
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    )
  }
  const cards = layoutRecords(section?.cards ?? []).filter(
    (card) =>
      mode !== "dual" ||
      activeSub === "all" ||
      !activeSub ||
      card.groupId === activeSub,
  )
  return (
    <LayoutExampleFrame
      label="Workspace layout"
      className={
        "sul-canvas-" + mode + (collapsed ? " sul-canvas-collapsed" : "")
      }
    >
      <header className="sul-canvas-header">
        <strong>
          <Layers2 aria-hidden="true" />
          {workspaceName}
        </strong>
        <Sheet
          open={menu}
          onOpenChange={setMenu}
        >
          <SheetTrigger asChild>
            <Button
              type="button"
              className="sul-canvas-menu-toggle"
              variant="outline"
              disabled={disabled}
              aria-label="Open layout menu"
            >
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="sul-canvas-menu"
          >
            <SheetHeader>
              <SheetTitle>{workspaceName}</SheetTitle>
              <SheetDescription>
                Choose a workspace to open.
              </SheetDescription>
            </SheetHeader>
            {navigation()}
            {mode === "dual" && section && secondary()}
          </SheetContent>
        </Sheet>
      </header>
      <div className="sul-canvas-workspace">
        <aside className="sul-canvas-navigation">
          {mode === "sidebar" && (
            <Button
              type="button"
              variant="ghost"
              disabled={disabled}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((current) => !current)}
            >
              <PanelLeftClose aria-hidden="true" />
              {!collapsed && "Collapse menu"}
            </Button>
          )}
          {navigation(mode === "dual" || (collapsed && mode === "sidebar"))}
        </aside>
        {mode === "dual" && section && (
          <aside className="sul-canvas-secondary">
            <strong>{section.label}</strong>
            {secondary()}
          </aside>
        )}
        <section className="sul-canvas-content">
          {section ? (
            <>
              <span className="sul-canvas-eyebrow">
                Workspace / {section.label}
              </span>
              <h2>{section.label}</h2>
              <p>{section.description}</p>
              {mode === "dual" && (
                <h3>{subs.find((item) => item.id === activeSub)?.label}</h3>
              )}
              <div className="sul-canvas-cards">
                {cards.map((card) => (
                  <article key={card.id}>
                    <Layers2 aria-hidden="true" />
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </article>
                ))}
              </div>
              {!cards.length && <p role="status">No items to display.</p>}
            </>
          ) : (
            <p role="status">No workspaces are available.</p>
          )}
        </section>
      </div>
    </LayoutExampleFrame>
  )
}
export type LayoutProject = {
  id: string
  name: string
  team: string
  dueDate: string
  description: string
  tasks: readonly string[]
  activity: string
}
export type MasterDetailLayoutProps = LayoutScope & {
  projects?: readonly LayoutProject[]
  selectedId?: string | null
  onSelectedIdChange?: (id: string | null) => void
}
export function MasterDetailLayoutView({
  projects = [],
  selectedId,
  onSelectedIdChange,
  disabled = false,
}: MasterDetailLayoutProps) {
  const id = useId(),
    items = layoutRecords(projects),
    [query, setQuery] = useState(""),
    [local, setLocal] = useState<string | null>(null),
    [tab, setTab] = useState("overview"),
    selected = items.find(
      (item) => item.id === (selectedId === undefined ? local : selectedId),
    ),
    heading = useRef<HTMLHeadingElement>(null),
    search = useRef<HTMLInputElement>(null),
    opener = useRef<HTMLButtonElement | null>(null),
    previous = useRef<string | undefined>(undefined)
  const visible = items.filter((item) =>
    (item.name + " " + item.team)
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  )
  useEffect(() => {
    if (previous.current !== selected?.id) {
      previous.current = selected?.id
      setTab("overview")
      if (selected) heading.current?.focus()
      else if (opener.current?.isConnected) opener.current.focus()
      else search.current?.focus()
    }
  }, [selected?.id])
  function choose(next: string | null) {
    if (disabled) return
    if (selectedId === undefined) setLocal(next)
    onSelectedIdChange?.(next)
  }
  return (
    <LayoutExampleFrame
      label="List and detail layout"
      className="sul-canvas-master"
    >
      <header className="sul-canvas-header">
        <strong>Project inbox</strong>
        <span>List · Details</span>
      </header>
      <div
        className={
          "sul-canvas-master-detail" +
          (selected ? " sul-canvas-has-selection" : "")
        }
      >
        <section
          className="sul-canvas-list"
          aria-label="Task list"
        >
          <Label htmlFor={id + "-search"}>Search list</Label>
          <Input
            ref={search}
            id={id + "-search"}
            value={query}
            disabled={disabled}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search project names"
          />
          {visible.map((item) => (
            <button
              type="button"
              key={item.id}
              disabled={disabled}
              aria-pressed={selected?.id === item.id}
              onClick={(event) => {
                opener.current = event.currentTarget
                choose(item.id)
              }}
            >
              <Layers2 aria-hidden="true" />
              <span>
                {item.name}
                <small>{item.team}</small>
              </span>
            </button>
          ))}
          {!visible.length && <p role="status">No search results.</p>}
        </section>
        <section
          className="sul-canvas-detail"
          aria-label="Project details"
        >
          {selected ? (
            <>
              <Button
                type="button"
                variant="ghost"
                disabled={disabled}
                onClick={() => choose(null)}
              >
                <ArrowLeft aria-hidden="true" />
                Back to list
              </Button>
              <h2
                ref={heading}
                tabIndex={-1}
              >
                {selected.name}
              </h2>
              <Tabs
                value={tab}
                onValueChange={setTab}
              >
                <TabsList aria-label="Detailed information">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="tasks">Task</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <h3>Project overview</h3>
                  <p>{selected.description}</p>
                  <p>
                    Team: {selected.team} · Due: {selected.dueDate}
                  </p>
                </TabsContent>
                <TabsContent value="tasks">
                  {selected.tasks.length ? (
                    selected.tasks.map((task, index) => (
                      <p key={index}>{task}</p>
                    ))
                  ) : (
                    <p>No tasks added.</p>
                  )}
                </TabsContent>
                <TabsContent value="activity">
                  <p>{selected.activity}</p>
                </TabsContent>
              </Tabs>
            </>
          ) : (
            <div className="sul-canvas-placeholder">
              <Layers2 aria-hidden="true" />
              <h2>Choose an action</h2>
              <p>Select a project from the list to view its details.</p>
            </div>
          )}
        </section>
      </div>
    </LayoutExampleFrame>
  )
}
export type LayoutProfile = { name: string; email: string }
export type ProfileLayoutProps = LayoutScope & {
  initialValues?: LayoutProfile
  onSubmit?: (
    values: LayoutProfile,
    context: LayoutRequestContext,
  ) => Promise<void> | void
  onValueChange?: (values: LayoutProfile) => void
}
export function validateLayoutProfile(value: LayoutProfile) {
  const errors: { name?: string; email?: string } = {}
  if (!value.name.trim() || value.name.trim().length > 60)
    errors.name = "Enter a name of 1–60 characters."
  if (
    value.email.trim().length > 254 ||
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email.trim())
  )
    errors.email = "Enter a valid email."
  return errors
}
export function ProfileLayoutView({
  initialValues = { name: "", email: "" },
  onSubmit,
  onValueChange,
  disabled = false,
  split = false,
}: ProfileLayoutProps & { split?: boolean }) {
  const id = useId(),
    [draft, setDraft] = useState(initialValues),
    [saved, setSaved] = useState(initialValues),
    [tab, setTab] = useState("overview"),
    [errors, setErrors] = useState<{ name?: string; email?: string }>({}),
    dirty = useRef(false),
    name = useRef<HTMLInputElement>(null),
    email = useRef<HTMLInputElement>(null),
    request = useLayoutRequest(disabled),
    locked = disabled || request.busy
  useEffect(() => {
    setSaved(initialValues)
    if (!dirty.current) setDraft(initialValues)
  }, [initialValues])
  function edit(next: LayoutProfile) {
    dirty.current = true
    setDraft(next)
    setErrors({})
    request.cancel()
  }
  function submit(event?: React.FormEvent) {
    event?.preventDefault()
    if (locked) return
    const nextErrors = validateLayoutProfile(draft)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      ;(nextErrors.name ? name : email).current?.focus()
      return
    }
    const next = { name: draft.name.trim(), email: draft.email.trim() }
    void request.run(
      (context) => onSubmit?.(next, context),
      () => {
        dirty.current = false
        setDraft(next)
        setSaved(next)
        onValueChange?.(next)
      },
    )
  }
  function cancel() {
    dirty.current = false
    setDraft(saved)
    setErrors({})
    request.cancel()
  }
  const form = (
    <form
      noValidate
      onSubmit={submit}
      aria-busy={request.busy}
    >
      <Label htmlFor={id + "-name"}>Name</Label>
      <Input
        ref={name}
        id={id + "-name"}
        autoComplete="name"
        value={draft.name}
        disabled={locked}
        aria-invalid={!!errors.name}
        aria-describedby={errors.name ? id + "-name-error" : undefined}
        onChange={(event) => edit({ ...draft, name: event.target.value })}
      />
      {errors.name && (
        <p
          role="alert"
          id={id + "-name-error"}
          className="sul-canvas-error"
        >
          {errors.name}
        </p>
      )}
      <Label htmlFor={id + "-email"}>Email</Label>
      <Input
        ref={email}
        id={id + "-email"}
        type="email"
        autoComplete="email"
        value={draft.email}
        disabled={locked}
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? id + "-email-error" : undefined}
        onChange={(event) => edit({ ...draft, email: event.target.value })}
      />
      {errors.email && (
        <p
          role="alert"
          id={id + "-email-error"}
          className="sul-canvas-error"
        >
          {errors.email}
        </p>
      )}
      {request.error && (
        <FormFeedback
          tone="error"
          title="Could not save."
          onRetry={() => submit()}
          busy={disabled}
        >
          {request.error}
        </FormFeedback>
      )}
      <div className="sul-canvas-tools">
        <Button
          type="button"
          variant="outline"
          disabled={locked}
          onClick={cancel}
        >
          Cancel changes
        </Button>
        <Button
          type="submit"
          disabled={locked}
        >
          {request.busy
            ? "Saving…"
            : split
              ? "Signup preview"
              : "Save changes"}
        </Button>
      </div>
      {request.status === "success" && (
        <p role="status">
          {onSubmit
            ? "Save complete."
            : "Input validated · No server request or account creation."}
        </p>
      )}
      <small>
        {onSubmit
          ? "Connected to your service handler."
          : "Local example · No account creation or server requests."}
      </small>
    </form>
  )
  return (
    <LayoutExampleFrame label={split ? "Split form layout" : "Centered form layout"}>
      <div className="sul-canvas-form-shell">
        {split && (
          <section className="sul-canvas-intro">
            <Layers2 aria-hidden="true" />
            <span>A new beginning</span>
            <h2>
              Good ideas
              <br />
              A place to grow together.
            </h2>
            <p>
              Start your team's first project. Turn a small experiment into the next possibility.
            </p>
          </section>
        )}
        <section className="sul-canvas-form-content">
          <div className="sul-canvas-form-card">
            <span className="sul-canvas-eyebrow">
              {split ? "Get started together" : "Workspace settings"}
            </span>
            <h2>{split ? "Let's get started" : "My workspace"}</h2>
            <p>Review the name and email, then continue.</p>
            {split ? (
              form
            ) : (
              <Tabs
                value={tab}
                onValueChange={setTab}
              >
                <TabsList aria-label="Settings section">
                  <TabsTrigger
                    value="overview"
                    disabled={request.busy}
                  >
                    Overview
                  </TabsTrigger>
                  <TabsTrigger
                    value="profile"
                    disabled={request.busy}
                  >
                    Profile
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview">
                  <h3>My team profile</h3>
                  <p>Set the name and contact details your team will use.</p>
                  <Button
                    type="button"
                    disabled={disabled}
                    onClick={() => setTab("profile")}
                  >
                    Set up profile
                  </Button>
                </TabsContent>
                <TabsContent value="profile">{form}</TabsContent>
              </Tabs>
            )}
          </div>
        </section>
      </div>
    </LayoutExampleFrame>
  )
}
`,ue=`"use client"
import type { ReactNode } from "react"
import "./layout-example.css"
export function LayoutExampleFrame({
  label,
  className = "",
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <section
      aria-label={label}
      className={"sul-canvas-example " + className}
    >
      {children}
    </section>
  )
}
`,de=`.sul-canvas-example {
  container: sul-canvas / inline-size;
  width: 100%;
  min-width: 0;
  overflow: clip;
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  text-align: left;
}
.sul-canvas-example h2 {
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  margin: var(--space-16) 0;
  overflow-wrap: anywhere;
}
.sul-canvas-example h3 {
  font-size: var(--font-16);
  font-weight: 600;
  margin: var(--space-16) 0;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-canvas-example p {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  margin: var(--space-14) 0;
  overflow-wrap: anywhere;
}
.sul-canvas-example small {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
  margin-top: var(--space-8);
}
.sul-canvas-example button,
.sul-canvas-menu button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  padding-block: var(--space-10);
  white-space: normal;
  overflow-wrap: anywhere;
}
.sul-canvas-example input {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  min-width: 0;
}
.sul-canvas-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  padding: var(--space-20);
  border-bottom: var(--theme-border-width) solid var(--border);
}
.sul-canvas-header strong {
  display: flex;
  align-items: center;
  gap: var(--space-10);
  min-width: 0;
  font-size: var(--font-15);
  overflow-wrap: anywhere;
}
.sul-canvas-header strong svg {
  width: var(--space-20);
  flex-shrink: 0;
}
.sul-canvas-header > span {
  font-size: var(--font-12);
  color: var(--muted-foreground);
}
.sul-canvas-workspace {
  display: flex;
  min-height: var(--space-400);
}
.sul-canvas-navigation {
  flex: 0 0 var(--space-170);
  background: var(--sidebar);
  border-right: var(--theme-border-width) solid var(--border);
  padding: var(--space-12);
  min-width: 0;
}
.sul-canvas-navigation > button {
  width: 100%;
}
.sul-canvas-navigation nav button,
.sul-canvas-secondary nav button,
.sul-canvas-menu nav button {
  width: 100%;
  display: flex;
  gap: var(--space-10);
  align-items: center;
  text-align: left;
  border-radius: var(--radius);
  font-size: var(--font-14);
  padding: var(--space-12);
  margin: var(--space-4) 0;
}
.sul-canvas-navigation nav button svg {
  width: var(--space-18);
  height: var(--space-18);
  flex-shrink: 0;
}
.sul-canvas-example button[aria-current="page"],
.sul-canvas-menu button[aria-current="page"],
.sul-canvas-list button[aria-pressed="true"] {
  background: var(--accent);
  color: var(--accent-foreground);
}
.sul-canvas-example button:disabled,
.sul-canvas-menu button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.sul-canvas-collapsed .sul-canvas-navigation,
.sul-canvas-dual .sul-canvas-navigation {
  flex-basis: var(--space-70);
  padding: var(--space-10);
}
.sul-canvas-top .sul-canvas-workspace {
  flex-direction: column;
}
.sul-canvas-top .sul-canvas-navigation {
  flex-basis: auto;
  border-right: 0;
  border-bottom: var(--theme-border-width) solid var(--border);
}
.sul-canvas-top .sul-canvas-navigation nav {
  display: flex;
  gap: var(--space-12);
}
.sul-canvas-secondary {
  flex: 0 0 var(--space-150);
  min-width: 0;
  border-right: var(--theme-border-width) solid var(--border);
  padding: var(--space-16) var(--space-10);
}
.sul-canvas-secondary > strong {
  display: block;
  padding: var(--space-12);
  overflow-wrap: anywhere;
}
.sul-canvas-content {
  flex: 1;
  min-width: 0;
  padding: var(--space-28);
}
.sul-canvas-eyebrow {
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-canvas-cards {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--space-160)), 1fr)
  );
  gap: var(--space-16);
  margin-top: var(--space-24);
}
.sul-canvas-cards article {
  min-width: 0;
  padding: var(--space-20);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-canvas-cards article > svg {
  width: var(--space-22);
  color: var(--muted-foreground);
}
.sul-canvas-example .sul-canvas-menu-toggle {
  display: none;
  flex-shrink: 0;
}
.sul-canvas-menu {
  width: min(var(--space-340), calc(100vw - var(--space-32)));
  overflow-y: auto;
  padding-bottom: var(--space-24);
}
.sul-canvas-menu nav {
  padding: 0 var(--space-20);
}
.sul-canvas-master-detail {
  display: grid;
  grid-template-columns: minmax(var(--space-200), 34%) minmax(0, 1fr);
  min-height: var(--space-440);
}
.sul-canvas-list {
  min-width: 0;
  border-right: var(--theme-border-width) solid var(--border);
  padding: var(--space-20);
}
.sul-canvas-list > label {
  margin-bottom: var(--space-12);
  display: block;
}
.sul-canvas-list > button {
  display: flex;
  align-items: center;
  text-align: left;
  gap: var(--space-12);
  padding: var(--space-16) var(--space-8);
  width: 100%;
  border-bottom: var(--theme-border-width) solid var(--border);
  font-size: var(--font-14);
}
.sul-canvas-list > button > svg {
  width: var(--space-18);
  flex-shrink: 0;
}
.sul-canvas-list > button > span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-canvas-detail {
  min-width: 0;
  padding: var(--space-24);
}
.sul-canvas-placeholder {
  padding-top: var(--space-70);
  text-align: center;
}
.sul-canvas-placeholder > svg {
  margin: 0 auto;
}
.sul-canvas-example [role="tablist"] {
  max-width: 100%;
  display: flex;
  flex-wrap: wrap;
  height: auto;
}
.sul-canvas-example [role="tab"] {
  min-width: 0;
}
.sul-canvas-form-shell {
  display: flex;
  min-height: var(--space-480);
}
.sul-canvas-form-content {
  flex: 1;
  min-width: 0;
  padding: var(--space-40) var(--space-28);
  display: grid;
  place-items: center;
}
.sul-canvas-form-card {
  width: 100%;
  max-width: var(--space-400);
}
.sul-canvas-form-card form {
  display: grid;
  gap: var(--space-14);
  margin-top: var(--space-24);
}
.sul-canvas-intro {
  flex: 0 0 43%;
  min-width: 0;
  padding: var(--space-40) var(--space-28);
  background: var(--accent);
  border-right: var(--theme-border-width) solid var(--border);
}
.sul-canvas-intro > svg {
  width: var(--space-36);
  height: var(--space-36);
  margin-bottom: var(--space-28);
}
.sul-canvas-intro > span {
  display: block;
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-canvas-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
}
.sul-canvas-example .sul-canvas-error {
  color: var(--destructive);
  font-size: var(--font-13);
  margin: 0;
}
@container sul-canvas (max-width:600px) {
  .sul-canvas-header {
    padding: var(--space-16);
  }
  .sul-canvas-example .sul-canvas-menu-toggle {
    display: inline-flex;
  }
  .sul-canvas-navigation,
  .sul-canvas-secondary {
    display: none;
  }
  .sul-canvas-content {
    padding: var(--space-24) var(--space-20);
  }
  .sul-canvas-master-detail {
    grid-template-columns: minmax(0, 1fr);
  }
  .sul-canvas-list {
    border-right: 0;
  }
  .sul-canvas-master-detail:not(.sul-canvas-has-selection) .sul-canvas-detail,
  .sul-canvas-master-detail.sul-canvas-has-selection .sul-canvas-list {
    display: none;
  }
  .sul-canvas-form-shell {
    flex-direction: column;
  }
  .sul-canvas-intro {
    padding: var(--space-28) var(--space-24);
    border-right: 0;
    border-bottom: var(--theme-border-width) solid var(--border);
  }
  .sul-canvas-form-content {
    padding: var(--space-28) var(--space-24);
  }
}

.sul-canvas-example button:focus-visible,
.sul-canvas-menu button:focus-visible,
.sul-canvas-example [tabindex]:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-2);
}
`,m=[`SidebarLayout`,`TopNavigationLayout`,`DualNavigationLayout`,`MasterDetailLayout`,`CenteredLayout`,`SplitLayout`];function h(e){if(e<0||e>5)throw Error(`Unknown layout guide: `+e);return{components:[`button`,`input`,`label`,`sheet`,`tabs`,`form-feedback`],docs:[`sheet`,`tabs`,`input`],summary:m[e]+`Keep all six files together: Example.tsx, layout-shared.tsx, LayoutExampleFrame.tsx, layout-example.css, and the selected sample JSON and schema.`,source:`src/components/examples/`+m[e]+`Example.tsx`,integration:e<3?`Provide sections with stable id, label, description, subsections, and cards. Control selection with value/onValueChange or use internal state. onNavigate reports section and submenu navigation. A Sheet menu is used in containers at or below 600px, with keyboard focus management and closing. Card groupId values drive submenu filtering.`:e===3?`Supply projects with id, name, team, dueDate, description, tasks, and activity. Control selection with selectedId/onSelectedIdChange. Search covers names and teams; stable ids preserve selection after reordering. A deleted selection shows empty details. On small screens, list and details alternate, with focus moved on selection and return.`:`Edit initialValues name/email as a draft and notify onValueChange after onSubmit(values,{signal}) succeeds. Preserve the draft on failure and allow retries. External updates for the same account do not overwrite edits; cancel uses the latest values. The default example validates input without server requests or account creation. Your application must handle real persistence and authorization.`,props:[...e<3?[[`sections / workspaceName`,`readonly LayoutSection[] / string`,`Replace menus, cards, and the workspace name. Empty lists display an empty state.`],[`value / onValueChange / onNavigate`,`string / function / function`,`Reflect callbacks in controlled selection. Submenu navigation receives (sectionId,subsectionId).`]]:e===3?[[`projects / selectedId / onSelectedIdChange`,`readonly LayoutProject[] / string|null / function`,`Provide a project list with stable IDs and a selected value.`]]:[[`initialValues / onValueChange`,`LayoutProfile / function`,`Provide a 1–60 character name and a valid email of up to 254 characters, then reflect the save result.`],[`onSubmit / LayoutActionError`,`(values,{signal})=>Promise<void>|void / Error`,`Connect signal to the real request. Pass only user-safe errors through LayoutActionError.`]],[`accountKey / resetKey / disabled`,`string / string / boolean`,`Changing account/key resets drafts, menus, and selection and cancels previous requests. Replace controlled values in your application. disabled blocks changes and new requests.`]].map(e=>e)}}var et=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/single-file-upload.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function SingleFileUploadExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="Add your first resource."
      description={sampleData.description}
      multiple={false}
      imagesOnly={false}
      showErrorExamples={false}
    />
  )
}
`,tt=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/multiple-file-upload.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function MultipleFileUploadExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="Multiple resources, one place."
      description={sampleData.description}
      multiple={true}
      imagesOnly={false}
      showErrorExamples={false}
    />
  )
}
`,nt=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/image-preview-upload.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function ImagePreviewUploadExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="Check the image's first impression."
      description={sampleData.description}
      multiple={true}
      imagesOnly={true}
      showErrorExamples={false}
    />
  )
}
`,rt=`"use client"
import { UploadView, type UploadProps } from "./upload-shared"
import sampleData from "@/sample-data/previews/upload-errors.samples.json"
export { UploadActionError } from "./upload-shared"
export type { UploadProps } from "./upload-shared"
export default function UploadErrorsExample(props: UploadProps = {}) {
  return (
    <UploadView
      {...props}
      title="A clear next step, even when something goes wrong."
      description={sampleData.description}
      multiple={false}
      imagesOnly={false}
      showErrorExamples={true}
    />
  )
}
`,it=`"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useId, useRef, useState } from "react"
import { UploadCloud, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UploadExampleFrame } from "./UploadExampleFrame"

export type UploadRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class UploadActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function useUploadRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: UploadRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof UploadActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export type UploadProps = {
  onUpload?: (
    files: readonly File[],
    context: UploadRequestContext,
  ) => Promise<void> | void
  onFilesChange?: (files: readonly File[]) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export const uploadMaxSize = 5 * 1024 * 1024
const allowed: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  pdf: "application/pdf",
  txt: "text/plain",
}
export function validateUploadFile(
  file: Pick<File, "name" | "size" | "type">,
  imagesOnly = false,
): string | undefined {
  if (!file.name.trim()) return "Files without a name cannot be added."
  if (!Number.isFinite(file.size) || file.size <= 0)
    return file.name + ": empty or invalid files cannot be added."
  if (file.size > uploadMaxSize)
    return file.name + ": choose files no larger than 5MB each."
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "",
    mime = Object.hasOwn(allowed, extension) ? allowed[extension] : undefined
  if (
    !mime ||
    (imagesOnly && !mime.startsWith("image/")) ||
    (file.type && file.type !== mime)
  )
    return file.name + ": unsupported file format."
}
export function uploadSizeText(size: number) {
  return size >= 1024 * 1024
    ? (size / (1024 * 1024)).toFixed(1) + " MB"
    : size === 0
      ? "0 KB"
      : Math.max(1, Math.round(size / 1024)) + " KB"
}
export function sameUploadFile(
  a: Pick<File, "name" | "size" | "lastModified">,
  b: Pick<File, "name" | "size" | "lastModified">,
) {
  return (
    a.name === b.name && a.size === b.size && a.lastModified === b.lastModified
  )
}
export async function readUploadPreview(file: File, signal: AbortSignal) {
  const url = URL.createObjectURL(file)
  try {
    await new Promise<void>((resolve, reject) => {
      const image = new Image()
      const cleanup = () => {
        image.onload = null
        image.onerror = null
        signal.removeEventListener("abort", abort)
      }
      const abort = () => {
        cleanup()
        image.src = ""
        reject(new Error("Cancel"))
      }
      image.onload = () => {
        cleanup()
        resolve()
      }
      image.onerror = () => {
        cleanup()
        reject(new Error("Could not read the image."))
      }
      if (signal.aborted) {
        abort()
        return
      }
      signal.addEventListener("abort", abort, { once: true })
      image.src = url
    })
    if (signal.aborted) throw new Error("Cancel")
    return url
  } catch (error) {
    URL.revokeObjectURL(url)
    throw error
  }
}
type UploadEntry = { id: number; file: File; preview?: string }
export function UploadView({
  onUpload,
  onFilesChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
  title,
  description,
  multiple = false,
  imagesOnly = false,
  showErrorExamples = false,
}: UploadProps & {
  title: string
  description: string
  multiple?: boolean
  imagesOnly?: boolean
  showErrorExamples?: boolean
}) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null),
    select = useRef<HTMLButtonElement>(null),
    entriesRef = useRef<UploadEntry[]>([]),
    reader = useRef<AbortController | null>(null),
    sequence = useRef(0),
    mounted = useRef(false)
  const [entries, setEntries] = useState<UploadEntry[]>([]),
    [errors, setErrors] = useState<string[]>([]),
    [reading, setReading] = useState(false),
    [dragging, setDragging] = useState(false),
    scope = JSON.stringify([accountKey, resetKey]),
    previousScope = useRef(scope),
    request = useUploadRequest(disabled, scope),
    maximum = multiple ? 5 : 1,
    locked = disabled || reading || request.busy
  function release(list: UploadEntry[]) {
    for (const entry of list)
      if (entry.preview) URL.revokeObjectURL(entry.preview)
  }
  function replace(next: UploadEntry[], notify = true) {
    const kept = new Set(next.map((entry) => entry.id))
    release(entriesRef.current.filter((entry) => !kept.has(entry.id)))
    entriesRef.current = next
    setEntries(next)
    if (notify) onFilesChange?.(next.map((entry) => entry.file))
  }
  function cancelRead() {
    reader.current?.abort()
    reader.current = null
    setReading(false)
    setDragging(false)
  }
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      reader.current?.abort()
      reader.current = null
      release(entriesRef.current)
      entriesRef.current = []
    }
  }, [])
  useEffect(() => {
    if (previousScope.current !== scope) {
      previousScope.current = scope
      cancelRead()
      replace([], false)
      setErrors([])
    }
  }, [scope])
  useEffect(() => {
    if (disabled) cancelRead()
  }, [disabled])
  async function add(incoming: File[]) {
    if (disabled || reader.current || request.busy || !incoming.length) return
    request.cancel()
    const controller = new AbortController()
    reader.current = controller
    setReading(true)
    setDragging(false)
    const previous = [...entriesRef.current],
      accepted = [...previous],
      created: UploadEntry[] = [],
      rejected: string[] = []
    try {
      for (const file of incoming) {
        if (controller.signal.aborted) break
        const problem = validateUploadFile(file, imagesOnly)
        if (problem) {
          rejected.push(problem)
          continue
        }
        if (accepted.some((entry) => sameUploadFile(entry.file, file))) {
          rejected.push(file.name + ": this file has already been added.")
          continue
        }
        if (accepted.length >= maximum) {
          rejected.push(
            "Maximum " +
              maximum +
              " files can be added. Delete an existing file and choose again.",
          )
          break
        }
        try {
          const preview = imagesOnly
            ? await readUploadPreview(file, controller.signal)
            : undefined
          const entry = { id: ++sequence.current, file, preview }
          created.push(entry)
          accepted.push(entry)
        } catch {
          if (!controller.signal.aborted)
            rejected.push(
              file.name +
                ": could not read the image preview. Choose another image.",
            )
        }
      }
      if (
        controller.signal.aborted ||
        !mounted.current ||
        reader.current !== controller
      ) {
        release(created)
        return
      }
      replace(accepted)
      setErrors(rejected)
    } finally {
      if (reader.current === controller) {
        reader.current = null
        if (mounted.current) setReading(false)
      }
    }
  }
  function remove(id: number) {
    if (locked) return
    request.cancel()
    replace(entriesRef.current.filter((entry) => entry.id !== id))
    setErrors([])
    select.current?.focus()
  }
  function clear() {
    if (locked) return
    request.cancel()
    replace([])
    setErrors([])
    select.current?.focus()
  }
  function upload() {
    if (locked || !entriesRef.current.length || !onUpload) return
    const files = entriesRef.current.map((entry) => entry.file)
    void request.run((context) => onUpload(files, context))
  }
  const accept = imagesOnly
    ? ".png,.jpg,.jpeg,.webp"
    : ".png,.jpg,.jpeg,.webp,.pdf,.txt"
  return (
    <UploadExampleFrame
      title={title}
      description={description}
    >
      <div
        className="sul-upload-dropzone"
        data-dragging={dragging}
        aria-busy={reading}
        onDragOver={(event) => {
          event.preventDefault()
          if (!locked) setDragging(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node))
            setDragging(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          void add(Array.from(event.dataTransfer.files))
        }}
      >
        <UploadCloud aria-hidden="true" />
        <strong>
          {reading
            ? "Reading the file…"
            : dragging
              ? "Drop files here."
              : "Drop files here."}
        </strong>
        <p id={id + "-rules"}>
          {imagesOnly ? "PNG, JPG, WEBP" : "PNG, JPG, WEBP, PDF, TXT"} · Up to 5MB per file · Maximum {maximum} items
        </p>
        <Button
          ref={select}
          type="button"
          variant="outline"
          disabled={locked}
          onClick={() => input.current?.click()}
        >
          Choose file
        </Button>
        <Input
          ref={input}
          hidden
          type="file"
          tabIndex={-1}
          aria-label="Choose an attachment"
          aria-describedby={id + "-rules"}
          accept={accept}
          multiple={multiple}
          disabled={locked}
          onChange={(event) => {
            void add(Array.from(event.target.files ?? []))
            event.target.value = ""
          }}
        />
      </div>
      {showErrorExamples && (
        <div className="sul-upload-tools">
          <Button
            type="button"
            variant="outline"
            disabled={locked}
            onClick={() =>
              setErrors([
                validateUploadFile({
                  name: "large-report.pdf",
                  size: uploadMaxSize + 1,
                  type: "application/pdf",
                })!,
              ])
            }
          >
            Show file-size error
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={locked}
            onClick={() =>
              setErrors([
                validateUploadFile({
                  name: "unsupported.exe",
                  size: 1024,
                  type: "application/octet-stream",
                })!,
              ])
            }
          >
            Show format error
          </Button>
        </div>
      )}
      {errors.length > 0 && (
        <FormFeedback
          tone="error"
          title="Check the file."
          onDismiss={() => setErrors([])}
        >
          {errors.map((error, index) => (
            <p key={index}>{error}</p>
          ))}
        </FormFeedback>
      )}
      {entries.length ? (
        <ul className="sul-upload-list">
          {entries.map((entry) => (
            <li key={entry.id}>
              {entry.preview ? (
                <img
                  src={entry.preview}
                  alt={entry.file.name + " Preview"}
                />
              ) : (
                <FileText aria-hidden="true" />
              )}
              <div>
                <strong title={entry.file.name}>{entry.file.name}</strong>
                <small>{uploadSizeText(entry.file.size)} · Added locally</small>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={locked}
                aria-label={entry.file.name + " Delete"}
                onClick={() => remove(entry.id)}
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="sul-upload-quiet">No files added yet.</p>
      )}
      <div className="sul-upload-tools">
        <p
          role="status"
          className="sul-upload-quiet"
        >
          {entries.length} / {maximum} items ·{" "}
          {uploadSizeText(
            entries.reduce((sum, entry) => sum + entry.file.size, 0),
          )}
        </p>
        <Button
          type="button"
          variant="ghost"
          disabled={locked || !entries.length}
          onClick={clear}
        >
          Delete all
        </Button>
      </div>
      {reading && (
        <p
          role="status"
          className="sul-upload-quiet"
        >
          Preparing the image preview.
        </p>
      )}
      {request.error && (
        <FormFeedback
          tone="error"
          title="Could not upload the file."
          onRetry={upload}
          busy={disabled}
        >
          {request.error}
        </FormFeedback>
      )}
      {onUpload ? (
        <div className="sul-upload-tools">
          <Button
            type="button"
            disabled={locked || !entries.length || request.status === "success"}
            onClick={upload}
          >
            {request.busy ? "Uploading…" : "Upload files"}
          </Button>
          {request.busy && (
            <Button
              type="button"
              variant="outline"
              onClick={request.cancel}
            >
              Cancel upload
            </Button>
          )}
        </div>
      ) : (
        <p className="sul-upload-quiet">Server transmission is not connected.</p>
      )}
      {request.status === "success" && (
        <p role="status">File upload complete.</p>
      )}
    </UploadExampleFrame>
  )
}
`,at=`"use client"
import { useId, type ReactNode } from "react"
import { UploadCloud } from "lucide-react"
import "./upload-example.css"
export function UploadExampleFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-upload-example"
      aria-labelledby={id}
    >
      <header className="sul-upload-heading">
        <UploadCloud aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-upload-content">{children}</div>
      <p className="sul-upload-note">
        Selected files remain in browser memory. Upload runs only when a service handler is connected.
      </p>
    </section>
  )
}
`,ot=`.sul-upload-example {
  width: min(100%, var(--space-680));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-upload-heading {
  margin-bottom: var(--space-24);
}
.sul-upload-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-upload-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-upload-heading p,
.sul-upload-note,
.sul-upload-quiet {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-upload-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-upload-dropzone {
  display: grid;
  justify-items: center;
  gap: var(--space-14);
  border: var(--theme-border-width) dashed var(--border);
  border-radius: var(--radius);
  padding: var(--space-28) var(--space-16);
  text-align: center;
  min-width: 0;
}
.sul-upload-dropzone[data-dragging="true"] {
  border-color: var(--primary);
  background: var(--accent);
}
.sul-upload-dropzone > svg {
  width: var(--space-30);
  height: var(--space-30);
  color: var(--muted-foreground);
}
.sul-upload-dropzone p {
  line-height: 1.8;
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-upload-example button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-upload-example button[data-size="icon"] {
  min-width: var(--space-44);
}
.sul-upload-list {
  display: grid;
  gap: var(--space-12);
  min-width: 0;
}
.sul-upload-list li {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  padding: var(--space-12);
  min-width: 0;
}
.sul-upload-list li > svg {
  flex-shrink: 0;
  width: var(--space-24);
  height: var(--space-24);
  color: var(--muted-foreground);
}
.sul-upload-list li > img {
  width: var(--space-48);
  height: var(--space-48);
  object-fit: cover;
  flex-shrink: 0;
  border-radius: calc(var(--radius) * 6 / 8);
}
.sul-upload-list li > div {
  min-width: 0;
  flex: 1;
}
.sul-upload-list strong {
  display: block;
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-upload-list small {
  display: block;
  color: var(--muted-foreground);
  line-height: 1.8;
}
.sul-upload-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
  min-width: 0;
}
.sul-upload-note {
  margin-top: var(--space-24);
  padding-top: var(--space-18);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-upload-list strong {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
`,g=[`SingleFileUpload`,`MultipleFileUpload`,`ImagePreviewUpload`,`UploadErrors`];function _(e){if(e<0||e>3)throw Error(`Unknown upload guide: `+e);return{components:[`button`,`input`,`form-feedback`],docs:[`input`,`button`],summary:g[e]+`Keep all six files together: Example.tsx, upload-shared.tsx, UploadExampleFrame.tsx, upload-example.css, and the selected sample JSON and schema.`,source:`src/components/examples/`+g[e]+`Example.tsx`,integration:`Files stay in browser memory; the upload button is hidden without onUpload. Checks enforce 5MB per file, nonempty files, matching extension/MIME, duplicates, and count limits. Image examples add files only after successful reading and revoke Object URLs on removal, reset, or unmount. Completion appears only after onUpload(files,{signal}) succeeds. Cancellation, account changes, and disabling cancel requests and ignore late results. Validate actual contents, size, authorization, and duplicates on the server and connect signal to the real request.`,props:[[`onUpload`,`(readonly File[], {signal})=>Promise<void>|void`,`Connects an explicit upload button. Failed uploads preserve files for retry. Cancellation does not guarantee server-side cancellation, so server deduplication is also required.`],[`onFilesChange`,`(readonly File[])=>void`,`Reports local list changes after selection/deletion. This list is not controlled through external value. Account reset and unmount do not trigger notifications.`],[`accountKey / resetKey / disabled`,`string / string / boolean`,`Changing account/key clears the list and previews and cancels prior requests. Disabling cancels file reading and upload while preserving the existing list.`],[`UploadActionError`,`Error`,`Only pass user-safe errors through this type. Do not expose ordinary exception details.`]]}}var st=`"use client"
import {
  SingleAccordionView,
  type SingleAccordionProps,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/single-accordion.samples.json"
export type { SingleAccordionProps } from "./accordion-shared"
export default function SingleAccordionExample(
  props: SingleAccordionProps = {},
) {
  const items = props.items ?? sampleData.items
  return (
    <SingleAccordionView
      {...props}
      items={items}
      title="Find the answers you need, one at a time."
      description="Opening one item closes the previous one; pressing it again collapses it."
    />
  )
}
`,ct=`"use client"
import {
  MultipleAccordionView,
  type MultipleAccordionProps,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/multiple-accordion.samples.json"
export type { MultipleAccordionProps } from "./accordion-shared"
export default function MultipleAccordionExample(
  props: MultipleAccordionProps = {},
) {
  const items = props.items ?? sampleData.items
  return (
    <MultipleAccordionView
      {...props}
      items={items}
      title="Compare multiple answers side by side."
      description="Open each item independently to compare answers."
    />
  )
}
`,lt=`"use client"
import {
  SingleAccordionView,
  type AccordionFaqItem,
  type SingleAccordionProps,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/default-open-accordion.samples.json"
export type { SingleAccordionProps } from "./accordion-shared"
export default function DefaultOpenAccordionExample(
  props: SingleAccordionProps = {},
) {
  const items: readonly AccordionFaqItem[] = props.items ?? sampleData.items
  return (
    <SingleAccordionView
      {...props}
      items={items}
      defaultValue={
        props.defaultValue ?? items.find((item) => !item.disabled)?.id ?? ""
      }
      title="Expand the first answer initially."
      description="Read the initially expanded answer, then try another question."
    />
  )
}
`,ut=`"use client"
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { AccordionExampleFrame } from "./AccordionExampleFrame"
import {
  AccordionResult,
  useAccordionRequest,
  validateAccordionSettings,
  type AccordionSettings,
  type AccordionRequestContext,
} from "./accordion-shared"
import sampleData from "@/sample-data/previews/settings-accordion.samples.json"
export { AccordionActionError } from "./accordion-shared"
export type SettingsAccordionProps = {
  value?: AccordionSettings
  onValueChange?: (settings: AccordionSettings) => void
  openGroups?: readonly string[]
  onOpenGroupsChange?: (groups: string[]) => void
  onSave?: (
    settings: AccordionSettings,
    context: AccordionRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export default function SettingsAccordionExample({
  value,
  onValueChange,
  openGroups,
  onOpenGroupsChange,
  onSave,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: SettingsAccordionProps = {}) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null),
    dirty = useRef(false),
    scope = JSON.stringify([accountKey, resetKey]),
    previousScope = useRef(scope)
  const [local, setLocal] = useState<AccordionSettings>(sampleData.settings),
    current = value ?? local
  const [draft, setDraft] = useState<AccordionSettings>(current),
    [localGroups, setLocalGroups] = useState<string[]>(["notifications"]),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [focusError, setFocusError] = useState(false)
  const groups = [...new Set(openGroups ?? localGroups)].filter((group) =>
      ["notifications", "workspace"].includes(group),
    ),
    request = useAccordionRequest(disabled, scope),
    locked = disabled || request.busy
  function changeGroups(next: string[]) {
    if (openGroups === undefined) setLocalGroups(next)
    onOpenGroupsChange?.(next)
  }
  useEffect(() => {
    if (previousScope.current !== scope) {
      previousScope.current = scope
      dirty.current = false
      const next = value ?? sampleData.settings
      setLocal(sampleData.settings)
      setDraft(next)
      setError("")
      setSaved(false)
      setFocusError(false)
      changeGroups(["notifications"])
    }
  }, [scope])
  useEffect(() => {
    if (!dirty.current) setDraft(current)
  }, [current])
  useEffect(() => {
    if (focusError && groups.includes("workspace")) {
      input.current?.focus()
      setFocusError(false)
    }
  }, [focusError, groups.join("|")])
  function edit(next: AccordionSettings) {
    dirty.current = true
    setDraft(next)
    setError("")
    setSaved(false)
    request.cancel()
  }
  function save(event?: FormEvent) {
    event?.preventDefault()
    if (locked) return
    const message = validateAccordionSettings(draft)
    if (message) {
      setError(message)
      changeGroups([...new Set([...groups, "workspace"])])
      setFocusError(true)
      return
    }
    const next = { ...draft, workspaceName: draft.workspaceName.trim() }
    void request.run(
      (context) => onSave?.(next, context),
      () => {
        dirty.current = false
        setDraft(next)
        if (value === undefined) setLocal(next)
        onValueChange?.(next)
        setSaved(true)
      },
    )
  }
  function reset() {
    if (locked) return
    dirty.current = false
    setDraft(current)
    setError("")
    setSaved(false)
    request.cancel()
  }
  return (
    <AccordionExampleFrame
      title="Stay composed as settings grow."
      description="Draft values survive collapsing and reopening a group."
    >
      <form
        noValidate
        className="sul-accordion-form"
        onSubmit={save}
        aria-busy={request.busy}
      >
        <Accordion
          type="multiple"
          value={groups}
          onValueChange={changeGroups}
        >
          <AccordionItem
            value="notifications"
            disabled={locked}
          >
            <AccordionTrigger>Notification settings</AccordionTrigger>
            <AccordionContent>
              <div className="sul-accordion-switch">
                <Label htmlFor={id + "-email"}>Email notifications</Label>
                <Switch
                  id={id + "-email"}
                  checked={draft.email}
                  disabled={locked}
                  onCheckedChange={(email) => edit({ ...draft, email })}
                />
              </div>
              <div className="sul-accordion-switch">
                <Label htmlFor={id + "-report"}>Weekly report</Label>
                <Switch
                  id={id + "-report"}
                  checked={draft.report}
                  disabled={locked}
                  onCheckedChange={(report) => edit({ ...draft, report })}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="workspace"
            disabled={locked}
          >
            <AccordionTrigger>Workspace information</AccordionTrigger>
            <AccordionContent>
              <div className="sul-accordion-field">
                <Label htmlFor={id + "-workspace"}>Workspace name</Label>
                <Input
                  ref={input}
                  id={id + "-workspace"}
                  value={draft.workspaceName}
                  disabled={locked}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + "-error" : undefined}
                  onChange={(event) =>
                    edit({ ...draft, workspaceName: event.target.value })
                  }
                />
                {error && (
                  <p
                    id={id + "-error"}
                    role="alert"
                    className="sul-accordion-error"
                  >
                    {error}
                  </p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <AccordionResult
          request={request}
          retry={() => save()}
        />
        <div className="sul-accordion-tools">
          <Button
            type="button"
            variant="outline"
            disabled={locked}
            onClick={reset}
          >
            Cancel changes
          </Button>
          <Button
            type="submit"
            disabled={locked}
          >
            Save group settings
          </Button>
        </div>
        {saved && (
          <p
            role="status"
            className="sul-accordion-quiet"
          >
            Settings saved. {draft.workspaceName} · Email{" "}
            {draft.email ? "On" : "Off"} · Report{" "}
            {draft.report ? "On" : "Off"}
          </p>
        )}
      </form>
    </AccordionExampleFrame>
  )
}
`,dt=`"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AccordionExampleFrame } from "./AccordionExampleFrame"
import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type AccordionRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class AccordionActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function useAccordionRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: AccordionRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof AccordionActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export type AccordionFaqItem = {
  id: string
  question: string
  answer: string
  disabled?: boolean
}
export function accordionFaqItems(
  items: readonly AccordionFaqItem[],
): AccordionFaqItem[] {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      !item.id.trim() ||
      seen.has(item.id) ||
      typeof item.question !== "string" ||
      !item.question.trim() ||
      typeof item.answer !== "string"
    )
      return false
    seen.add(item.id)
    return true
  })
}
export function validAccordionIds(
  ids: readonly string[],
  items: readonly AccordionFaqItem[],
) {
  const available = new Set(
    accordionFaqItems(items)
      .filter((item) => !item.disabled)
      .map((item) => item.id),
  )
  return [...new Set(ids)].filter((id) => available.has(id))
}
export type AccordionFaqProps = {
  items?: readonly AccordionFaqItem[]
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export type SingleAccordionProps = AccordionFaqProps & {
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}
export type MultipleAccordionProps = AccordionFaqProps & {
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (ids: string[]) => void
}
export type AccordionSettings = {
  workspaceName: string
  email: boolean
  report: boolean
}
export function validateAccordionSettings(value: AccordionSettings) {
  if (
    !value ||
    typeof value.workspaceName !== "string" ||
    !value.workspaceName.trim()
  )
    return "Enter a workspace name."
  if (value.workspaceName.trim().length > 36)
    return "Keep the workspace name within 36 characters."
  if (typeof value.email !== "boolean" || typeof value.report !== "boolean")
    return "Check notification settings."
  return ""
}
export function AccordionResult({
  request,
  retry,
}: {
  request: { busy: boolean; error: string; status: string }
  retry: () => void
}) {
  return request.busy ? (
    <p
      role="status"
      className="sul-accordion-quiet"
    >
      Saving…
    </p>
  ) : request.error ? (
    <FormFeedback
      tone="error"
      title="Could not save settings."
      onRetry={retry}
    >
      {request.error}
    </FormFeedback>
  ) : null
}

function FaqItems({
  items,
  disabled,
}: {
  items: readonly AccordionFaqItem[]
  disabled: boolean
}) {
  return items.map((item) => (
    <AccordionItem
      key={item.id}
      value={item.id}
      disabled={disabled || !!item.disabled}
    >
      <AccordionTrigger>{item.question}</AccordionTrigger>
      <AccordionContent>
        <p className="sul-accordion-answer">{item.answer}</p>
      </AccordionContent>
    </AccordionItem>
  ))
}
function SingleState({
  items = [],
  value,
  defaultValue = "",
  onValueChange,
  disabled = false,
  title,
  description,
}: SingleAccordionProps & { title: string; description: string }) {
  const [local, setLocal] = useState(defaultValue),
    valid = accordionFaqItems(items),
    selected = validAccordionIds([value ?? local], valid)[0] ?? ""
  return (
    <AccordionExampleFrame
      title={title}
      description={description}
    >
      {valid.length ? (
        <Accordion
          type="single"
          collapsible
          value={selected}
          onValueChange={(next) => {
            if (!disabled) {
              if (value === undefined) setLocal(next)
              onValueChange?.(next)
            }
          }}
        >
          <FaqItems
            items={valid}
            disabled={disabled}
          />
        </Accordion>
      ) : (
        <p role="status">No questions to display.</p>
      )}
      <p
        role="status"
        className="sul-accordion-quiet"
      >
        Open items {selected ? 1 : 0} items
      </p>
    </AccordionExampleFrame>
  )
}
export function SingleAccordionView(
  props: SingleAccordionProps & { title: string; description: string },
) {
  return (
    <SingleState
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
    />
  )
}
function MultipleState({
  items = [],
  value,
  defaultValue = [],
  onValueChange,
  disabled = false,
  title,
  description,
}: MultipleAccordionProps & { title: string; description: string }) {
  const [local, setLocal] = useState<readonly string[]>(defaultValue),
    valid = accordionFaqItems(items),
    selected = validAccordionIds(value ?? local, valid)
  return (
    <AccordionExampleFrame
      title={title}
      description={description}
    >
      {valid.length ? (
        <Accordion
          type="multiple"
          value={selected}
          onValueChange={(next) => {
            if (!disabled) {
              if (value === undefined) setLocal(next)
              onValueChange?.(next)
            }
          }}
        >
          <FaqItems
            items={valid}
            disabled={disabled}
          />
        </Accordion>
      ) : (
        <p role="status">No questions to display.</p>
      )}
      <p
        role="status"
        className="sul-accordion-quiet"
      >
        Open items {selected.length} items
      </p>
    </AccordionExampleFrame>
  )
}
export function MultipleAccordionView(
  props: MultipleAccordionProps & { title: string; description: string },
) {
  return (
    <MultipleState
      key={JSON.stringify([props.accountKey, props.resetKey])}
      {...props}
    />
  )
}
`,en=`"use client"
import { useId, type ReactNode } from "react"
import { ListCollapse } from "lucide-react"
import "./accordion-example.css"
export function AccordionExampleFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-accordion-example"
      aria-labelledby={id}
    >
      <header className="sul-accordion-heading">
        <ListCollapse aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-accordion-content">{children}</div>
      <p className="sul-accordion-note">
        Use Enter/Space to toggle headings and arrow keys/Home/End to move.
      </p>
    </section>
  )
}
`,tn=`.sul-accordion-example {
  width: min(100%, var(--space-680));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-accordion-heading {
  margin-bottom: var(--space-24);
}
.sul-accordion-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-accordion-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-accordion-heading p,
.sul-accordion-note,
.sul-accordion-quiet {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-accordion-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-accordion-example [data-slot="accordion-trigger"] {
  min-height: var(--space-56);
  line-height: 1.8;
  overflow-wrap: anywhere;
  padding-inline: var(--space-4);
}
.sul-accordion-example [data-slot="accordion-trigger"] > svg {
  flex-shrink: 0;
}
.sul-accordion-example [data-slot="accordion-content"] {
  overflow-wrap: anywhere;
}
.sul-accordion-answer {
  color: var(--muted-foreground);
  line-height: 1.9;
  padding-inline: var(--space-4);
  white-space: pre-line;
}
.sul-accordion-note {
  margin-top: var(--space-24);
  padding-top: var(--space-18);
  border-top: var(--theme-border-width) solid var(--border);
}
.sul-accordion-form {
  display: grid;
  gap: var(--space-22);
  min-width: 0;
}
.sul-accordion-field {
  display: grid;
  gap: var(--space-10);
  padding: var(--space-12) var(--space-4);
  min-width: 0;
}
.sul-accordion-field input {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  min-width: 0;
}
.sul-accordion-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  min-height: var(--space-48);
  padding: var(--space-8) var(--space-4);
  line-height: 1.7;
}
.sul-accordion-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-12);
}
.sul-accordion-tools button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-accordion-error {
  color: var(--destructive);
  font-size: var(--font-13);
  line-height: 1.7;
}
`,H=[`SingleAccordion`,`MultipleAccordion`,`DefaultOpenAccordion`,`SettingsAccordion`];function y(e){if(e<0||e>3)throw Error(`Unknown accordion guide: `+e);let t=[[`accountKey / resetKey / disabled`,`string / string / boolean`,`Changing the account or reset key resets internal state and previous save requests. Replace controlled values with the new account's data. disabled blocks new actions.`]];return{components:e===3?[`accordion`,`button`,`input`,`label`,`switch`,`form-feedback`]:[`accordion`,`form-feedback`],docs:e===3?[`accordion`,`input`,`switch`]:[`accordion`],summary:H[e]+`Keep all six files together: Example.tsx, accordion-shared.tsx, AccordionExampleFrame.tsx, accordion-example.css, and the selected sample JSON and schema.`,source:`src/components/examples/`+H[e]+`Example.tsx`,integration:e===3?`Settings drafts survive collapsing a group. Reflect onValueChange only after onSave(settings,{signal}) succeeds. Failure preserves the draft and a user-safe error for retry. An empty name opens the group and focuses its input. Discard restores the latest application value. External updates for the same account do not overwrite an edited draft. Validate real authorization and persistence in your service.`:`Provide items with stable id, question, and answer. Empty IDs, duplicate IDs, and empty questions are excluded; disabled items cannot open. Selection survives reordering by ID, and deleted items do not count as open. Headings use Radix Accordion keyboard navigation, aria-expanded, and linked content regions. defaultValue sets the initial state; with value, your application must reflect change callbacks.`,props:e===3?[[`value / onValueChange`,`AccordionSettings / function`,`Provide workspaceName (1–36 trimmed characters), email, and report (boolean).`],[`onSave / AccordionActionError`,`(settings,{signal})=>Promise<void>|void / Error`,`Connect signal to the real request. Pass only user-safe messages through AccordionActionError.`],[`openGroups / onOpenGroupsChange`,`readonly string[] / function`,`Optionally control the notifications and workspace groups. Reflect the callback that opens workspace when validation fails.`],...t]:[[`items`,`readonly AccordionFaqItem[]`,`Provide stable id, question, answer, and optional disabled. An empty array shows an empty state.`],[`value / defaultValue / onValueChange`,e===1?`readonly string[] / readonly string[] / function`:`string / string / function`,e===2?`If defaultValue is omitted, the first enabled item opens. Providing value enables controlled mode.`:`Omit value for internal state. defaultValue sets the initial selection; in controlled mode, reflect the change callback.`],...t]}}var nn=`"use client"
import { useRef, useState } from "react"
import { Archive, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  HelpResult,
  useHelpRequest,
  useHelpScopeReset,
  type HelpRequestContext,
} from "./help-shared"
import sampleData from "@/sample-data/previews/context-tooltip.samples.json"
export { HelpActionError } from "./help-shared"
export type TooltipLabels = {
  favorite: string
  archive: string
  saveHint: string
  removeHint: string
  archiveHint: string
}
export type ContextTooltipProps = {
  labels?: TooltipLabels
  favorite?: boolean
  onFavoriteChange?: (value: boolean) => void
  archived?: boolean
  onArchivedChange?: (value: boolean) => void
  onToggleFavorite?: (
    next: boolean,
    context: HelpRequestContext,
  ) => Promise<void> | void
  onArchive?: (context: HelpRequestContext) => Promise<void> | void
  onRestore?: (context: HelpRequestContext) => Promise<void> | void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export default function ContextTooltipExample({
  labels = sampleData.labels,
  favorite,
  onFavoriteChange,
  archived,
  onArchivedChange,
  onToggleFavorite,
  onArchive,
  onRestore,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: ContextTooltipProps = {}) {
  const [localFavorite, setLocalFavorite] = useState(false),
    [localArchived, setLocalArchived] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const saved = favorite ?? localFavorite,
    stored = archived ?? localArchived
  const scope = JSON.stringify([accountKey, resetKey]),
    request = useHelpRequest(disabled, scope)
  const last = useRef<{
    kind: "favorite" | "archive" | "restore"
    next?: boolean
  }>({ kind: "favorite" })
  useHelpScopeReset(scope, () => {
    setLocalFavorite(false)
    setLocalArchived(false)
    setHelpOpen(false)
  })
  function act(kind: "favorite" | "archive" | "restore", next = !saved) {
    if (
      (kind === "archive" && stored) ||
      (kind === "restore" && onArchive && !onRestore)
    )
      return
    last.current = { kind, next }
    void request.run(
      (context) =>
        kind === "favorite"
          ? onToggleFavorite?.(next, context)
          : kind === "archive"
            ? onArchive?.(context)
            : onRestore?.(context),
      () => {
        if (kind === "favorite") {
          if (favorite === undefined) setLocalFavorite(next)
          onFavoriteChange?.(next)
        } else {
          const value = kind === "archive"
          if (archived === undefined) setLocalArchived(value)
          onArchivedChange?.(value)
        }
      },
    )
  }
  return (
    <HelpExampleFrame
      title="When a short explanation helps."
      description="Hover over the icon or move focus with Tab."
    >
      <TooltipProvider delayDuration={200}>
        <div className="sul-help-tools">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label={labels.favorite}
                aria-pressed={saved}
                disabled={disabled || request.busy}
                onClick={() => act("favorite")}
              >
                <Star
                  aria-hidden="true"
                  fill={saved ? "currentColor" : "none"}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="sul-help-tooltip">
              {saved ? labels.removeHint : labels.saveHint}
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label={labels.archive}
                disabled={disabled || request.busy || stored}
                onClick={() => act("archive")}
              >
                <Archive aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="sul-help-tooltip">
              {labels.archiveHint}
            </TooltipContent>
          </Tooltip>
          <Popover
            open={helpOpen}
            onOpenChange={setHelpOpen}
          >
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                disabled={disabled}
              >
                Action description
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="sul-help-popover"
              aria-label="Icon action description"
            >
              <h4>Icon action description</h4>
              <p>Favorite: {labels.saveHint}</p>
              <p>Archived: {labels.archiveHint}</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setHelpOpen(false)}
              >
                Close help
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      </TooltipProvider>
      <p
        role="status"
        className="sul-help-quiet"
      >
        {saved ? "Added to favorites." : "Not added to favorites."}{" "}
        {stored ? "Project archived." : ""}
      </p>
      {stored && (!onArchive || onRestore) && (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || request.busy}
          onClick={() => act("restore")}
        >
          {onRestore ? "Restore archived item" : "Undo example archive"}
        </Button>
      )}
      <HelpResult
        request={request}
        retry={() => act(last.current.kind, last.current.next)}
        disabled={disabled}
      />
    </HelpExampleFrame>
  )
}
`,rn=`"use client"
import { useEffect, useId, useRef } from "react"
import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  useHelpOpen,
  useHelpScopeReset,
  type HelpOpenProps,
} from "./help-shared"
import sampleData from "@/sample-data/previews/metric-help.samples.json"
export type HelpMetric = {
  id: string
  label: string
  valueText: string
  trendText: string
  title: string
  description: string
  formula: string
  note: string
}
export type MetricHelpProps = HelpOpenProps & { metric?: HelpMetric | null }
export default function MetricHelpExample({
  metric = sampleData.metric,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: MetricHelpProps = {}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLDivElement>(null)
  const [shown, change] = useHelpOpen(open, onOpenChange),
    scope = JSON.stringify([accountKey, metric?.id, resetKey])
  useHelpScopeReset(scope, () => change(false))
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  return (
    <HelpExampleFrame
      title="Bring the meaning of numbers closer."
      description="Press the button beside a metric to inspect how it is calculated."
    >
      <div
        className="sul-help-metric"
        ref={summary}
        tabIndex={-1}
      >
        {metric ? (
          <>
            <div className="sul-help-tools">
              <span>{metric.label}</span>
              <Popover
                open={shown}
                onOpenChange={change}
              >
                <PopoverTrigger asChild>
                  <Button
                    ref={trigger}
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={metric.label + " Description"}
                    disabled={disabled}
                  >
                    <Info aria-hidden="true" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="sul-help-popover"
                  aria-labelledby={id + "-title"}
                  aria-describedby={id + "-description"}
                  onCloseAutoFocus={(event) => {
                    if (!trigger.current || trigger.current.disabled) {
                      event.preventDefault()
                      summary.current?.focus()
                    }
                  }}
                >
                  <h4 id={id + "-title"}>{metric.title}</h4>
                  <p id={id + "-description"}>{metric.description}</p>
                  <p className="sul-help-formula">{metric.formula}</p>
                  <small>{metric.note}</small>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => change(false)}
                  >
                    Close explanation
                  </Button>
                </PopoverContent>
              </Popover>
            </div>
            <strong>{metric.valueText}</strong>
            <p>{metric.trendText}</p>
          </>
        ) : (
          <p role="status">No metrics to display.</p>
        )}
      </div>
    </HelpExampleFrame>
  )
}
`,an=`"use client"
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  HelpResult,
  helpRecords,
  useHelpOpen,
  useHelpScopeReset,
  useHelpRequest,
  validHelpSettings,
  type HelpOpenProps,
  type HelpSettings,
  type HelpRequestContext,
} from "./help-shared"
import sampleData from "@/sample-data/previews/quick-settings.samples.json"
export { HelpActionError } from "./help-shared"
export type QuickSettingsProps = HelpOpenProps & {
  value?: HelpSettings
  onValueChange?: (settings: HelpSettings) => void
  rows?: readonly { id: string; label: string }[]
  onApply?: (
    settings: HelpSettings,
    context: HelpRequestContext,
  ) => Promise<void> | void
}
export default function QuickSettingsExample({
  value,
  onValueChange,
  rows = sampleData.rows,
  onApply,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: QuickSettingsProps = {}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLDivElement>(null)
  const [localValue, setLocalValue] = useState<HelpSettings>(
      sampleData.settings as HelpSettings,
    ),
    current = value ?? localValue
  const [draft, setDraft] = useState<HelpSettings>(current)
  const [shown, change] = useHelpOpen(open, onOpenChange),
    scope = JSON.stringify([accountKey, resetKey]),
    request = useHelpRequest(disabled, scope)
  useHelpScopeReset(scope, () => {
    change(false)
    setLocalValue(sampleData.settings as HelpSettings)
  })
  useEffect(() => {
    if (!shown) request.cancel()
    else {
      setDraft({ ...current })
    }
  }, [shown, request.cancel])
  useEffect(() => {
    if (disabled || !validHelpSettings(current)) {
      request.cancel()
      change(false)
    }
  }, [disabled, current, request.cancel])
  function show(next: boolean) {
    if (request.busy) return
    if (next) {
      setDraft({ ...current })
      request.cancel()
    }
    change(next)
  }
  function apply(event?: FormEvent) {
    event?.preventDefault()
    if (!validHelpSettings(draft)) return
    const next = { ...draft }
    void request.run(
      (context) => onApply?.(next, context),
      () => {
        if (value === undefined) setLocalValue(next)
        onValueChange?.(next)
        change(false)
      },
    )
  }
  return (
    <HelpExampleFrame
      title="Small settings, right in place."
      description="Change settings and compare Apply with Cancel."
    >
      <div
        ref={summary}
        tabIndex={-1}
        className="sul-help-settings-preview"
        data-density={current.density}
      >
        <h4>My dashboard</h4>
        {validHelpSettings(current) ? (
          <>
            {current.charts && (
              <div
                className="sul-help-chart"
                aria-label="Example chart"
              >
                {sampleData.bars.map((height, index) => (
                  <i
                    key={index}
                    style={{ height: height + "%" }}
                  />
                ))}
              </div>
            )}
            {helpRecords(rows).map((row) => (
              <p key={row.id}>{row.label}</p>
            ))}
          </>
        ) : (
          <p role="status">Check display settings.</p>
        )}
      </div>
      <Popover
        open={shown && validHelpSettings(current)}
        onOpenChange={show}
      >
        <PopoverTrigger asChild>
          <Button
            ref={trigger}
            type="button"
            variant="outline"
            disabled={disabled || request.busy || !validHelpSettings(current)}
          >
            <SlidersHorizontal aria-hidden="true" />
            Quick settings
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="sul-help-popover"
          aria-labelledby={id + "-title"}
          aria-describedby={id + "-description"}
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onInteractOutside={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            if (!trigger.current || trigger.current.disabled) {
              event.preventDefault()
              summary.current?.focus()
            }
          }}
        >
          <form onSubmit={apply}>
            <h4 id={id + "-title"}>Show dashboard</h4>
            <p id={id + "-description"}>
              Applying settings updates the preview.
            </p>
            <div className="sul-help-field">
              <Label htmlFor={id + "-density"}>Row spacing</Label>
              <Select
                value={draft.density}
                disabled={disabled || request.busy}
                onValueChange={(value) => {
                  if (value === "comfortable" || value === "compact") {
                    setDraft((current) => ({ ...current, density: value }))
                    request.cancel()
                  }
                }}
              >
                <SelectTrigger id={id + "-density"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="comfortable">Default</SelectItem>
                  <SelectItem value="compact">Compact</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sul-help-switch">
              <Label htmlFor={id + "-charts"}>Show charts</Label>
              <Switch
                id={id + "-charts"}
                checked={draft.charts}
                disabled={disabled || request.busy}
                onCheckedChange={(charts) => {
                  setDraft((current) => ({ ...current, charts }))
                  request.cancel()
                }}
              />
            </div>
            <HelpResult
              request={request}
              retry={() => apply()}
              disabled={disabled}
            />
            <div className="sul-help-tools">
              <Button
                type="button"
                variant="outline"
                disabled={request.busy}
                onClick={() => show(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={disabled || request.busy}
              >
                Apply settings
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
      {validHelpSettings(current) && (
        <p
          role="status"
          className="sul-help-quiet"
        >
          {current.density === "compact" ? "Compact" : "Default"} Density · Charts{" "}
          {current.charts ? "Display" : "Hidden"}
        </p>
      )}
    </HelpExampleFrame>
  )
}
`,on=`"use client"
import { useEffect, useId, useRef } from "react"
import { Mail, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { HelpExampleFrame } from "./HelpExampleFrame"
import {
  HelpResult,
  useHelpOpen,
  useHelpScopeReset,
  useHelpRequest,
  validHelpMember,
  type HelpMember,
  type HelpOpenProps,
  type HelpRequestContext,
} from "./help-shared"
import sampleData from "@/sample-data/previews/member-card.samples.json"
export { HelpActionError } from "./help-shared"
export type MemberCardProps = HelpOpenProps & {
  member?: HelpMember | null
  onContact?: (
    member: HelpMember,
    context: HelpRequestContext,
  ) => Promise<void> | void
}
export default function MemberCardExample({
  member = sampleData.member,
  onContact,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: MemberCardProps = {}) {
  const id = useId(),
    trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLDivElement>(null),
    record = validHelpMember(member) ? member : null
  const [shown, change] = useHelpOpen(open, onOpenChange),
    scope = JSON.stringify([accountKey, record?.id, resetKey]),
    request = useHelpRequest(disabled, scope)
  useHelpScopeReset(scope, () => change(false))
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
  }, [shown, request.cancel])
  function show(next: boolean) {
    if (!request.busy) change(next)
  }
  function contact() {
    if (record) void request.run((context) => onContact?.(record, context))
  }
  return (
    <HelpExampleFrame
      title="Meet the person behind the name."
      description="Open the card and inspect the role and contact action."
    >
      <div
        ref={summary}
        tabIndex={-1}
      >
        {record ? (
          <Popover
            open={shown}
            onOpenChange={show}
          >
            <PopoverTrigger asChild>
              <Button
                ref={trigger}
                type="button"
                variant="outline"
                className="sul-help-member-trigger"
                aria-label={record.name + " Member information"}
                disabled={disabled}
              >
                <Avatar aria-hidden="true">
                  <AvatarFallback>{record.initials}</AvatarFallback>
                </Avatar>
                <span>
                  <strong>{record.name}</strong>
                  <small>{record.role}</small>
                </span>
                <Info aria-hidden="true" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="sul-help-popover"
              aria-labelledby={id + "-title"}
              aria-describedby={id + "-description"}
              onEscapeKeyDown={(event) => {
                if (request.busy) event.preventDefault()
              }}
              onInteractOutside={(event) => {
                if (request.busy) event.preventDefault()
              }}
              onCloseAutoFocus={(event) => {
                if (!trigger.current || trigger.current.disabled) {
                  event.preventDefault()
                  summary.current?.focus()
                }
              }}
            >
              <div className="sul-help-member-card">
                <Avatar aria-hidden="true">
                  <AvatarFallback>{record.initials}</AvatarFallback>
                </Avatar>
                <h4 id={id + "-title"}>{record.name}</h4>
                <p>
                  {record.role} · {record.team}
                </p>
                <span>{record.status}</span>
                <p id={id + "-description"}>{record.bio}</p>
                <Button
                  type="button"
                  disabled={disabled || request.busy}
                  onClick={contact}
                >
                  <Mail aria-hidden="true" />
                  {onContact ? "Contact" : "Check contact action"}
                </Button>
                <HelpResult
                  request={request}
                  retry={contact}
                  disabled={disabled}
                  success={
                    onContact
                      ? "Contact action complete."
                      : "Contact action checked. No email was sent."
                  }
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={request.busy}
                  onClick={() => show(false)}
                >
                  Close information
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        ) : (
          <p role="status">No member to display.</p>
        )}
      </div>
    </HelpExampleFrame>
  )
}
`,sn=`"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type HelpRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class HelpActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function useHelpRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: HelpRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof HelpActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function helpRecords<T extends { id: string }>(
  records: readonly T[],
): T[] {
  const seen = new Set<string>()
  return records.filter((record) => {
    if (
      !record ||
      typeof record.id !== "string" ||
      !record.id.trim() ||
      seen.has(record.id)
    )
      return false
    seen.add(record.id)
    return true
  })
}

export type HelpOpenProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export function useHelpOpen(
  open: boolean | undefined,
  onOpenChange?: (open: boolean) => void,
) {
  const [local, setLocal] = useState(false)
  function change(value: boolean) {
    if (open === undefined) setLocal(value)
    onOpenChange?.(value)
  }
  return [open ?? local, change] as const
}
export function useHelpScopeReset(scope: string, reset: () => void) {
  const previous = useRef(scope)
  useEffect(() => {
    if (previous.current !== scope) {
      previous.current = scope
      reset()
    }
  }, [scope])
}
export function HelpResult({
  request,
  retry,
  success,
  disabled = false,
}: {
  request: { busy: boolean; error: string; status: string }
  retry?: () => void
  success?: string
  disabled?: boolean
}) {
  if (request.busy)
    return (
      <p
        role="status"
        className="sul-help-quiet"
      >
        Processing…
      </p>
    )
  if (request.error)
    return (
      <FormFeedback
        tone="error"
        title="Could not process the action."
        onRetry={retry}
        busy={disabled}
      >
        {request.error}
      </FormFeedback>
    )
  return request.status === "success" && success ? (
    <p
      role="status"
      className="sul-help-quiet"
    >
      {success}
    </p>
  ) : null
}
export type HelpSettings = {
  density: "comfortable" | "compact"
  charts: boolean
}
export function validHelpSettings(value: HelpSettings) {
  return (
    !!value &&
    ["comfortable", "compact"].includes(value.density) &&
    typeof value.charts === "boolean"
  )
}
export type HelpMember = {
  id: string
  name: string
  role: string
  team: string
  status: string
  bio: string
  initials: string
}
export function validHelpMember(
  value: HelpMember | null | undefined,
): value is HelpMember {
  return (
    !!value &&
    ["id", "name", "role", "team", "status", "bio", "initials"].every(
      (key) => typeof value[key as keyof HelpMember] === "string",
    ) &&
    !!value.id.trim() &&
    !!value.name.trim()
  )
}
`,b=`"use client"
import { useId, type ReactNode } from "react"
import { HelpCircle } from "lucide-react"
import "./help-example.css"
export function HelpExampleFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-help-example"
      aria-labelledby={id}
    >
      <header className="sul-help-heading">
        <HelpCircle aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-help-content">{children}</div>
      <p className="sul-help-note">
        The icon's name and main state remain available without opening its explanation.
      </p>
    </section>
  )
}
`,x=`.sul-help-example {
  width: min(100%, var(--space-640));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-help-heading {
  margin-bottom: var(--space-24);
}
.sul-help-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-help-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-help-heading p,
.sul-help-quiet,
.sul-help-note {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-help-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
  justify-items: start;
}
.sul-help-tools {
  display: flex;
  gap: var(--space-12);
  flex-wrap: wrap;
  align-items: center;
  min-width: 0;
}
.sul-help-example button:not([role="switch"]),
.sul-help-popover button:not([role="switch"]),
.sul-help-popover [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-help-example button:not([role="switch"]),
.sul-help-popover button:not([role="switch"]) {
  height: auto;
  white-space: normal;
  padding-block: var(--space-10);
}
.sul-help-tooltip {
  max-width: min(var(--space-320), calc(100vw - var(--space-32)));
  font-size: var(--font-13);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-help-popover {
  width: min(var(--space-340), calc(100vw - var(--space-32)));
  max-height: calc(100dvh - var(--space-48));
  overflow-y: auto;
  display: grid;
  gap: var(--space-16);
  padding: var(--space-22);
  border-radius: var(--radius);
  color: var(--foreground);
}
.sul-help-popover h4 {
  font-weight: 600;
  font-size: var(--font-17);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.sul-help-popover p {
  line-height: 1.8;
  font-size: var(--font-14);
  overflow-wrap: anywhere;
}
.sul-help-popover small {
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}
.sul-help-popover form {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-help-formula {
  padding: var(--space-14);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-help-metric {
  display: grid;
  gap: var(--space-12);
  min-width: 0;
  width: 100%;
  padding: var(--space-24);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-help-metric > strong {
  font-size: clamp(var(--font-25), 4vw, var(--font-36));
  font-weight: 600;
  overflow-wrap: anywhere;
}
.sul-help-metric > p {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
}
.sul-help-settings-preview {
  display: grid;
  gap: var(--space-18);
  width: 100%;
  min-width: 0;
  padding: var(--space-22);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-help-settings-preview h4 {
  font-weight: 600;
  line-height: 1.7;
}
.sul-help-settings-preview > p {
  padding-block: var(--space-12);
  border-bottom: var(--theme-border-width) solid var(--border);
  overflow-wrap: anywhere;
  line-height: 1.7;
}
.sul-help-settings-preview[data-density="compact"] {
  gap: var(--space-10);
}
.sul-help-settings-preview[data-density="compact"] > p {
  padding-block: var(--space-6);
}
.sul-help-chart {
  display: flex;
  align-items: end;
  gap: var(--space-8);
  height: var(--space-90);
  min-width: 0;
}
.sul-help-chart i {
  flex: 1;
  min-width: 0;
  background: var(--primary);
  border-radius: calc(var(--radius) * 3 / 8) calc(var(--radius) * 3 / 8) 0 0;
}
.sul-help-field {
  display: grid;
  gap: var(--space-10);
  min-width: 0;
}
.sul-help-field [data-slot="select-trigger"] {
  width: 100%;
}
.sul-help-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  min-height: var(--space-44);
}
.sul-help-switch label {
  min-height: var(--space-44);
  display: flex;
  align-items: center;
}
.sul-help-example .sul-help-member-trigger {
  min-height: var(--space-72);
  height: auto;
  max-width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--space-14);
  padding: var(--space-16);
}
.sul-help-member-trigger > span:not([data-slot="avatar"]) {
  display: grid;
  gap: var(--space-5);
  min-width: 0;
  overflow-wrap: anywhere;
  text-align: start;
}
.sul-help-member-trigger small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  line-height: 1.7;
}
.sul-help-member-card {
  display: grid;
  justify-items: center;
  gap: var(--space-16);
  min-width: 0;
  text-align: center;
}
.sul-help-member-card > span:not([data-slot="avatar"]) {
  color: var(--muted-foreground);
  font-size: var(--font-13);
  line-height: 1.8;
}
.sul-help-member-card [data-slot="button"] {
  width: 100%;
}
.sul-help-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}
.sul-help-metric:focus-visible,
.sul-help-settings-preview:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-help-popover [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
@media (max-width: 600px) {
  .sul-help-example {
    padding: var(--space-20);
  }
  .sul-help-heading h3 {
    font-size: var(--font-20);
  }
  .sul-help-metric {
    padding: var(--space-18);
  }
}

.sul-help-example button[data-size="icon"],
.sul-help-popover button[data-size="icon"] {
  min-width: var(--space-44);
}
`,S=[`ContextTooltip`,`MetricHelp`,`QuickSettings`,`MemberCard`],C=[[`accountKey / resetKey / disabled`,`string / string / boolean`,`Changing account or resetKey resets the previous request and display state. Disabling prevents new actions. Your application must connect signal to the real request too.`],[`HelpActionError`,`Error`,`Pass only user-safe failure messages through this type. Do not reveal ordinary exception details.`]],w=[[`open / onOpenChange`,`boolean / function`,`Optionally controls opening. Reflect change callbacks when passing controlled values. Initially open state is supported.`]];function T(e){let t=[{components:[`button`,`tooltip`,`popover`,`form-feedback`],docs:[`tooltip`,`popover`,`button`],integration:`Tooltip provides short, noninteractive explanations. Preserve the button's accessible name and state. Touch users can read the same explanation in an action popover. Update state after favorite, archive, or restore handlers succeed. If real archiving is connected without a restore handler, do not show a simulated restore button. The service owns archive confirmation and authorization.`,props:[[`labels`,`TooltipLabels`,`Provide the button name and favorite/archive descriptions.`],[`favorite / onFavoriteChange / archived / onArchivedChange`,`boolean / function`,`Controls selection and archived state. Reflect new values in callbacks.`],[`onToggleFavorite / onArchive / onRestore`,`Function and {signal}`,`Connect real save, archive, and restore handlers. Failures preserve state for retry.`],...C]},{components:[`button`,`popover`,`form-feedback`],docs:[`popover`,`button`],integration:`Your application supplies the metric's display text, description, formula, and note. This example does not calculate amounts or metrics. Open the explanation by click, keyboard, or touch; close it with Escape, an outside click, or the close button. A changed target id requests closure.`,props:[[`metric`,`HelpMetric | null`,`Provide id, label, valueText, trendText, title, description, formula, and note. null means no metric is available.`],...w,[`accountKey / resetKey / disabled`,`string / string / boolean`,`Connect target changes, display reset, and disabling.`]]},{components:[`button`,`popover`,`select`,`label`,`switch`,`form-feedback`],docs:[`popover`,`select`,`switch`],integration:`A settings draft does not change the current screen until applied. Reflect onValueChange after onApply(settings,{signal}) succeeds. Failure preserves the popover and draft for retry. Updates for the same account do not overwrite an open draft; the next opening uses the latest value. Closing and duplicate submissions are blocked while saving.`,props:[[`value / onValueChange`,`HelpSettings / function`,`density is comfortable/compact and charts is boolean. If omitted, sample settings are managed in memory.`],[`rows`,`readonly {id,label}[]`,`Replace preview rows. Empty and duplicate IDs are excluded.`],[`onApply`,`(settings,{signal})=>Promise<void>|void`,`Connect persistence for the application's display settings.`],...w,...C]},{components:[`button`,`popover`,`avatar`,`form-feedback`],docs:[`popover`,`avatar`,`button`],integration:`Member information uses a Popover opened by click, keyboard, or touch. Supply the member's id, name, role, team, status, bio, and initials; connect contact through onContact(member,{signal}). The default example sends no email and opens no external window. Your service must validate message delivery, navigation, permissions, and retry deduplication. Changing member id or account cancels the previous request.`,props:[[`member`,`HelpMember | null`,`Member metadata to display. An invalid or missing id/name shows an empty state.`],[`onContact`,`(member,{signal})=>Promise<void>|void`,`Connect the contact action. Failure keeps the card open with a safe error and retry.`],...w,...C]}][e];if(!t)throw Error(`Unknown help guide: `+e);return{...t,summary:S[e]+`Keep all six files together: Example.tsx, help-shared.tsx, HelpExampleFrame.tsx, help-example.css, and the selected sample JSON and schema. They use the same source as the preview.`,source:`src/components/examples/`+S[e]+`Example.tsx`}}var cn=`"use client"
import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { PanelExampleFrame } from "./PanelExampleFrame"
import {
  panelFocusTarget,
  usePanelScopeReset,
  panelChoices,
  usePanelOpen,
  validPanelProject,
  type PanelChoice,
  type PanelProject,
  type PanelOpenProps,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/details-sheet.samples.json"
export type DetailsSheetProps = PanelOpenProps & {
  project?: PanelProject | null
  owners?: readonly PanelChoice[]
  statuses?: readonly PanelChoice[]
  loading?: boolean
  error?: string
  onRetry?: () => void
}
export default function DetailsSheetExample({
  project = sampleData.project,
  owners = sampleData.owners,
  statuses = sampleData.statuses,
  loading = false,
  error,
  onRetry,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: DetailsSheetProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const record = validPanelProject(project) ? project : null
  const scope = JSON.stringify([accountKey, record?.id, resetKey])
  usePanelScopeReset(scope, () => {
    change(false)
  })
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  return (
    <PanelExampleFrame
      title="More detail without leaving the list."
      description="View project details in the right-hand panel."
    >
      <div
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        <strong>
          {loading
            ? "Loading projects…"
            : (record?.name ?? "No project selected.")}
        </strong>
        <p>
          {record && !loading
            ? (panelChoices(owners).find((owner) => owner.id === record.ownerId)
                ?.label ?? "Unassigned")
            : "View the current state in the details panel."}
        </p>
      </div>
      <Button
        ref={trigger}
        type="button"
        disabled={disabled || (!record && !loading && !error)}
        onClick={() => change(true)}
      >
        Open details panel
      </Button>
      <Sheet
        open={shown}
        onOpenChange={change}
      >
        <SheetContent
          className="sul-panel-sheet"
          showCloseButton={false}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
        >
          <SheetHeader>
            <SheetTitle>Project details</SheetTitle>
            <SheetDescription>
              Review the current project's progress.
            </SheetDescription>
          </SheetHeader>
          <div className="sul-panel-body">
            {loading ? (
              <ContentState
                state="loading"
                title="Loading details."
              />
            ) : error ? (
              <ContentState
                state="error"
                title="Could not load information."
                description={error}
                onAction={onRetry}
                busy={disabled}
              />
            ) : record ? (
              <>
                <h3>{record.name}</h3>
                <dl className="sul-panel-details">
                  <div>
                    <dt>Owner</dt>
                    <dd>
                      {panelChoices(owners).find(
                        (owner) => owner.id === record.ownerId,
                      )?.label ?? "Unassigned"}
                    </dd>
                  </div>
                  <div>
                    <dt>Progress status</dt>
                    <dd>
                      {panelChoices(statuses).find(
                        (status) => status.id === record.statusId,
                      )?.label ?? "Unspecified status"}
                    </dd>
                  </div>
                  <div>
                    <dt>Due date</dt>
                    <dd>{record.dueDate || "Undecided"}</dd>
                  </div>
                  <div>
                    <dt>Completed tasks</dt>
                    <dd>
                      {record.completed} / {record.total}
                    </dd>
                  </div>
                </dl>
                <p className="sul-panel-description">{record.description}</p>
              </>
            ) : (
              <ContentState
                state="empty"
                title="No project selected."
              />
            )}
          </div>
          <SheetFooter>
            <Button
              type="button"
              onClick={() => change(false)}
            >
              Close details panel
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </PanelExampleFrame>
  )
}
`,ln=`"use client"
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { PanelExampleFrame } from "./PanelExampleFrame"
import {
  panelFocusTarget,
  usePanelScopeReset,
  PanelResult,
  panelChoices,
  usePanelOpen,
  usePanelRequest,
  validPanelProject,
  type PanelChoice,
  type PanelProject,
  type PanelOpenProps,
  type PanelRequestContext,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/edit-sheet.samples.json"
export { PanelActionError } from "./panel-shared"
export type EditSheetProps = PanelOpenProps & {
  project?: PanelProject | null
  owners?: readonly PanelChoice[]
  statuses?: readonly PanelChoice[]
  onProjectChange?: (project: PanelProject) => void
  onSave?: (
    draft: PanelProject,
    context: PanelRequestContext,
  ) => Promise<void> | void
}
export function validatePanelDraft(
  draft: PanelProject,
  owners: readonly PanelChoice[],
  statuses: readonly PanelChoice[],
) {
  const errors: { name?: string; ownerId?: string; statusId?: string } = {}
  if (!draft.name.trim() || draft.name.trim().length > 40)
    errors.name = "Enter a project name of 1–40 characters."
  if (!panelChoices(owners).some((owner) => owner.id === draft.ownerId))
    errors.ownerId = "Choose a valid owner."
  if (!panelChoices(statuses).some((status) => status.id === draft.statusId))
    errors.statusId = "Choose a valid progress status."
  return errors
}
export default function EditSheetExample({
  project,
  owners = sampleData.owners,
  statuses = sampleData.statuses,
  onProjectChange,
  onSave,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: EditSheetProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const id = useId(),
    nameInput = useRef<HTMLInputElement>(null),
    ownerInput = useRef<HTMLButtonElement>(null),
    statusInput = useRef<HTMLButtonElement>(null)
  const [localProject, setLocalProject] = useState<PanelProject>(
    sampleData.project,
  )
  const selected = project === undefined ? localProject : project
  const record = validPanelProject(selected) ? selected : null
  const [draft, setDraft] = useState<PanelProject>(record ?? sampleData.project)
  const [errors, setErrors] = useState<ReturnType<typeof validatePanelDraft>>(
    {},
  )
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const scope = JSON.stringify([accountKey, record?.id, resetKey])
  const request = usePanelRequest(disabled, scope)
  usePanelScopeReset(scope, () => {
    change(false)
    setErrors({})
    if (record) setDraft(record)
  })
  useEffect(() => {
    setLocalProject(sampleData.project)
  }, [accountKey])
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
    else if (record) {
      setDraft({ ...record })
      setErrors({})
    }
  }, [shown, request.cancel])
  function show(value: boolean) {
    if (request.busy) return
    if (value && record) {
      setDraft({ ...record })
      setErrors({})
      request.cancel()
    }
    change(value)
  }
  function submit(event?: FormEvent) {
    event?.preventDefault()
    if (!record || request.busy || disabled) return
    const nextErrors = validatePanelDraft(draft, owners, statuses)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      ;(nextErrors.name
        ? nameInput.current
        : nextErrors.ownerId
          ? ownerInput.current
          : statusInput.current
      )?.focus()
      return
    }
    const saved = { ...draft, name: draft.name.trim() }
    void request.run(
      (context) => onSave?.(saved, context),
      () => {
        if (project === undefined) setLocalProject(saved)
        onProjectChange?.(saved)
        change(false)
      },
    )
  }
  function update(key: "name" | "ownerId" | "statusId", value: string) {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors({})
    request.cancel()
  }
  return (
    <PanelExampleFrame
      title="Quickly edit only what matters."
      description="Save updates the summary; Cancel restores the input."
    >
      <div
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        <strong>{record?.name ?? "No project selected."}</strong>
        <p>
          {record
            ? (panelChoices(owners).find((owner) => owner.id === record.ownerId)
                ?.label ?? "Unassigned") +
              " · " +
              (panelChoices(statuses).find(
                (status) => status.id === record.statusId,
              )?.label ?? "Unspecified status")
            : "Select a project to edit first."}
        </p>
      </div>
      <Button
        ref={trigger}
        type="button"
        disabled={disabled || !record}
        onClick={() => show(true)}
      >
        Edit project
      </Button>
      <Sheet
        open={shown}
        onOpenChange={show}
      >
        <SheetContent
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
          className="sul-panel-sheet"
          showCloseButton={false}
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onInteractOutside={(event) => {
            if (request.busy) event.preventDefault()
          }}
        >
          <SheetHeader>
            <SheetTitle>Edit project</SheetTitle>
            <SheetDescription>
              Changes take effect only after saving completes.
            </SheetDescription>
          </SheetHeader>
          <form
            noValidate
            onSubmit={submit}
            className="sul-panel-form"
          >
            <div className="sul-panel-body">
              <div className="sul-panel-field">
                <Label htmlFor={id + "-name"}>Project name</Label>
                <Input
                  ref={nameInput}
                  id={id + "-name"}
                  value={draft.name}
                  maxLength={40}
                  disabled={disabled || request.busy}
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? id + "-name-error" : undefined
                  }
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name && (
                  <p
                    id={id + "-name-error"}
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="sul-panel-field">
                <Label htmlFor={id + "-owner"}>Owner</Label>
                <Select
                  value={draft.ownerId}
                  onValueChange={(value) => update("ownerId", value)}
                  disabled={disabled || request.busy}
                >
                  <SelectTrigger
                    ref={ownerInput}
                    id={id + "-owner"}
                    aria-invalid={!!errors.ownerId}
                    aria-describedby={
                      errors.ownerId ? id + "-owner-error" : undefined
                    }
                  >
                    <SelectValue placeholder="Choose owner" />
                  </SelectTrigger>
                  <SelectContent>
                    {panelChoices(owners).map((owner) => (
                      <SelectItem
                        key={owner.id}
                        value={owner.id}
                      >
                        {owner.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.ownerId && (
                  <p
                    id={id + "-owner-error"}
                    role="alert"
                  >
                    {errors.ownerId}
                  </p>
                )}
              </div>
              <div className="sul-panel-field">
                <Label htmlFor={id + "-status"}>Progress status</Label>
                <Select
                  value={draft.statusId}
                  onValueChange={(value) => update("statusId", value)}
                  disabled={disabled || request.busy}
                >
                  <SelectTrigger
                    ref={statusInput}
                    id={id + "-status"}
                    aria-invalid={!!errors.statusId}
                    aria-describedby={
                      errors.statusId ? id + "-status-error" : undefined
                    }
                  >
                    <SelectValue placeholder="Choose status" />
                  </SelectTrigger>
                  <SelectContent>
                    {panelChoices(statuses).map((status) => (
                      <SelectItem
                        key={status.id}
                        value={status.id}
                      >
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.statusId && (
                  <p
                    id={id + "-status-error"}
                    role="alert"
                  >
                    {errors.statusId}
                  </p>
                )}
              </div>
              <PanelResult
                request={request}
                retry={() => submit()}
                disabled={disabled}
              />
            </div>
            <SheetFooter>
              <Button
                type="submit"
                disabled={disabled || request.busy}
              >
                {request.busy ? "Saving…" : "Save changes"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={request.busy}
                onClick={() => show(false)}
              >
                Cancel
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </PanelExampleFrame>
  )
}
`,un=`"use client"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { PanelExampleFrame } from "./PanelExampleFrame"
import {
  panelFocusTarget,
  usePanelScopeReset,
  PanelResult,
  panelChoices,
  panelRecords,
  usePanelOpen,
  usePanelRequest,
  type PanelChoice,
  type PanelFilters,
  type PanelOpenProps,
  type PanelRequestContext,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/filter-sheet.samples.json"
export { PanelActionError } from "./panel-shared"
export type FilterProject = {
  id: string
  name: string
  ownerId: string
  statusId: string
}
export function filterPanelProjects(
  projects: readonly FilterProject[],
  filters: PanelFilters,
  currentUserId?: string,
) {
  return panelRecords(projects).filter(
    (project) =>
      (filters.statusId === null || project.statusId === filters.statusId) &&
      (!filters.mineOnly ||
        (!!currentUserId && project.ownerId === currentUserId)),
  )
}
export type FilterSheetProps = PanelOpenProps & {
  projects?: readonly FilterProject[]
  statuses?: readonly PanelChoice[]
  currentUserId?: string
  value?: PanelFilters
  onValueChange?: (filters: PanelFilters) => void
  onApply?: (
    filters: PanelFilters,
    context: PanelRequestContext,
  ) => Promise<void> | void
}
export default function FilterSheetExample({
  projects,
  statuses = sampleData.statuses,
  currentUserId,
  value,
  onValueChange,
  onApply,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: FilterSheetProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const id = useId(),
    choices = panelChoices(statuses)
  const rows = projects ?? sampleData.projects,
    user =
      currentUserId ??
      (projects === undefined ? sampleData.currentUserId : undefined)
  const [localValue, setLocalValue] = useState<PanelFilters>({
    statusId: null,
    mineOnly: false,
  })
  const current = value ?? localValue
  const [draft, setDraft] = useState<PanelFilters>(current)
  const [validation, setValidation] = useState("")
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const scope = JSON.stringify([
    accountKey,
    resetKey,
    user,
    choices.map((choice) => choice.id),
  ])
  const request = usePanelRequest(disabled, scope)
  const visible = filterPanelProjects(rows, current, user)
  usePanelScopeReset(scope, () => {
    change(false)
    setValidation("")
    setLocalValue({ statusId: null, mineOnly: false })
  })
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
    else {
      setDraft({ ...current })
      setValidation("")
    }
  }, [shown, request.cancel])
  function show(next: boolean) {
    if (request.busy) return
    if (next) {
      setDraft({ ...current })
      setValidation("")
      request.cancel()
    }
    change(next)
  }
  function apply() {
    if (
      draft.statusId !== null &&
      !choices.some((choice) => choice.id === draft.statusId)
    ) {
      setValidation("Choose a valid progress status.")
      return
    }
    if (draft.mineOnly && !user) {
      setValidation("User information required for the My projects filter is missing.")
      return
    }
    const next = { ...draft }
    void request.run(
      (context) => onApply?.(next, context),
      () => {
        if (value === undefined) setLocalValue(next)
        onValueChange?.(next)
        change(false)
      },
    )
  }
  return (
    <PanelExampleFrame
      title="Gather the criteria you want to inspect."
      description="Separates filter drafts from the criteria actually applied."
    >
      <p
        role="status"
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        Applied filters:{" "}
        {choices.find((choice) => choice.id === current.statusId)?.label ??
          (current.statusId === null ? "All" : "Unknown status")}{" "}
        · {current.mineOnly ? "My projects only" : "All owners"} ·{" "}
        {visible.length} items
      </p>
      <ul className="sul-panel-projects">
        {visible.map((project) => (
          <li key={project.id}>{project.name}</li>
        ))}
      </ul>
      {!visible.length && (
        <p className="sul-panel-quiet">No projects match the filters.</p>
      )}
      <Button
        ref={trigger}
        type="button"
        disabled={disabled}
        onClick={() => show(true)}
      >
        Open filters
      </Button>
      <Sheet
        open={shown}
        onOpenChange={show}
      >
        <SheetContent
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
          className="sul-panel-sheet"
          showCloseButton={false}
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onInteractOutside={(event) => {
            if (request.busy) event.preventDefault()
          }}
        >
          <SheetHeader>
            <SheetTitle>Project filter</SheetTitle>
            <SheetDescription>
              Keeps the existing query filters until Apply.
            </SheetDescription>
          </SheetHeader>
          <div className="sul-panel-body">
            <div className="sul-panel-field">
              <Label htmlFor={id + "-status"}>Progress status</Label>
              <Select
                value={draft.statusId === null ? "all" : "id:" + draft.statusId}
                disabled={disabled || request.busy}
                onValueChange={(selected) => {
                  setDraft((current) => ({
                    ...current,
                    statusId: selected === "all" ? null : selected.slice(3),
                  }))
                  setValidation("")
                  request.cancel()
                }}
              >
                <SelectTrigger id={id + "-status"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  {choices.map((choice) => (
                    <SelectItem
                      key={choice.id}
                      value={"id:" + choice.id}
                    >
                      {choice.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="sul-panel-check">
              <Checkbox
                id={id + "-mine"}
                checked={draft.mineOnly}
                disabled={disabled || request.busy || !user}
                onCheckedChange={(checked) => {
                  setDraft((current) => ({
                    ...current,
                    mineOnly: checked === true,
                  }))
                  setValidation("")
                  request.cancel()
                }}
              />
              <Label htmlFor={id + "-mine"}>Show only my projects</Label>
            </div>
            {validation && <p role="alert">{validation}</p>}
            <PanelResult
              request={request}
              retry={apply}
              disabled={disabled}
            />
          </div>
          <SheetFooter>
            <Button
              type="button"
              disabled={disabled || request.busy}
              onClick={apply}
            >
              Apply filters
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={request.busy}
              onClick={() => show(false)}
            >
              Cancel
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </PanelExampleFrame>
  )
}
`,dn=`"use client"
import { useEffect, useRef, useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer"
import { PanelExampleFrame } from "./PanelExampleFrame"
import {
  panelFocusTarget,
  usePanelScopeReset,
  PanelResult,
  usePanelOpen,
  usePanelRequest,
  validPanelGoal,
  type PanelOpenProps,
  type PanelRequestContext,
} from "./panel-shared"
import sampleData from "@/sample-data/previews/mobile-drawer.samples.json"
export { PanelActionError } from "./panel-shared"
export type MobileDrawerProps = PanelOpenProps & {
  value?: number
  onValueChange?: (goal: number) => void
  onSave?: (goal: number, context: PanelRequestContext) => Promise<void> | void
}
export default function MobileDrawerExample({
  value,
  onValueChange,
  onSave,
  open,
  onOpenChange,
  accountKey = "demo",
  resetKey = "",
  disabled = false,
}: MobileDrawerProps = {}) {
  const trigger = useRef<HTMLButtonElement>(null),
    summary = useRef<HTMLElement>(null)
  const [localValue, setLocalValue] = useState(sampleData.goal)
  const goal = value ?? localValue
  const [draft, setDraft] = useState(goal)
  const [shown, change] = usePanelOpen(open, onOpenChange)
  const scope = JSON.stringify([accountKey, resetKey])
  const request = usePanelRequest(disabled, scope)
  usePanelScopeReset(scope, () => {
    change(false)
    setLocalValue(sampleData.goal)
  })
  useEffect(() => {
    if (disabled) change(false)
  }, [disabled])
  useEffect(() => {
    if (!shown) request.cancel()
    else setDraft(goal)
  }, [shown, request.cancel])
  useEffect(() => {
    if (!validPanelGoal(goal)) {
      request.cancel()
      change(false)
    }
  }, [goal, request.cancel])
  function show(next: boolean) {
    if (request.busy) return
    if (next) {
      setDraft(goal)
      request.cancel()
    }
    change(next)
  }
  function save() {
    if (!validPanelGoal(draft)) return
    void request.run(
      (context) => onSave?.(draft, context),
      () => {
        if (value === undefined) setLocalValue(draft)
        onValueChange?.(draft)
        change(false)
      },
    )
  }
  return (
    <PanelExampleFrame
      title="Comfortable on small screens too."
      description="Adjust the target in the bottom panel and compare Save with Cancel."
    >
      <div
        className="sul-panel-summary"
        ref={(element) => {
          summary.current = element
        }}
        tabIndex={-1}
      >
        <span>Weekly task target</span>
        <strong>
          {validPanelGoal(goal) ? goal + " records" : "Check the target range."}
        </strong>
      </div>
      <Button
        ref={trigger}
        type="button"
        disabled={disabled || !validPanelGoal(goal)}
        onClick={() => show(true)}
      >
        Adjust target
      </Button>
      <Drawer
        autoFocus
        open={shown && validPanelGoal(goal)}
        onOpenChange={show}
        dismissible={!request.busy}
      >
        <DrawerContent
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            panelFocusTarget(trigger.current, summary.current)
          }}
          className="sul-panel-drawer"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
        >
          <div className="sul-panel-drawer-inner">
            <DrawerHeader>
              <DrawerTitle>This week's goals</DrawerTitle>
              <DrawerDescription>
                Adjust between 20 and 200 in increments of 10.
              </DrawerDescription>
            </DrawerHeader>
            <div className="sul-panel-body">
              <div className="sul-panel-goal">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Decrease target by 10"
                  disabled={
                    disabled ||
                    request.busy ||
                    !validPanelGoal(draft) ||
                    draft <= 20
                  }
                  onClick={() => {
                    setDraft((current) => Math.max(20, current - 10))
                    request.cancel()
                  }}
                >
                  <Minus aria-hidden="true" />
                </Button>
                <output
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {draft}
                  <small> records / week</small>
                </output>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Increase target by 10"
                  disabled={
                    disabled ||
                    request.busy ||
                    !validPanelGoal(draft) ||
                    draft >= 200
                  }
                  onClick={() => {
                    setDraft((current) => Math.min(200, current + 10))
                    request.cancel()
                  }}
                >
                  <Plus aria-hidden="true" />
                </Button>
              </div>
              <div
                className="sul-panel-goal-bars"
                aria-hidden="true"
              >
                {sampleData.bars.map((height, index) => (
                  <i
                    key={index}
                    style={{ height: (height * draft) / 200 + "%" }}
                  />
                ))}
              </div>
              <PanelResult
                request={request}
                retry={save}
                disabled={disabled}
              />
            </div>
            <DrawerFooter>
              <Button
                type="button"
                disabled={disabled || request.busy || !validPanelGoal(draft)}
                onClick={save}
              >
                {request.busy ? "Saving…" : "Save target"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={request.busy}
                onClick={() => show(false)}
              >
                Cancel
              </Button>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </PanelExampleFrame>
  )
}
`,er=`"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type PanelRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class PanelActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function usePanelRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: PanelRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof PanelActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function panelRecords<T extends { id: string }>(
  records: readonly T[],
): T[] {
  const seen = new Set<string>()
  return records.filter((record) => {
    if (
      !record ||
      typeof record.id !== "string" ||
      !record.id.trim() ||
      seen.has(record.id)
    )
      return false
    seen.add(record.id)
    return true
  })
}

export type PanelChoice = { id: string; label: string }
export type PanelProject = {
  id: string
  name: string
  ownerId: string
  statusId: string
  dueDate: string
  completed: number
  total: number
  description: string
}
export type PanelFilters = { statusId: string | null; mineOnly: boolean }
export type PanelOpenProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  accountKey?: string
  resetKey?: string
  disabled?: boolean
}
export function panelChoices(choices: readonly PanelChoice[]) {
  return panelRecords(choices).filter(
    (choice) => typeof choice.label === "string" && choice.label.trim(),
  )
}
export function validPanelProject(
  project: PanelProject | null | undefined,
): project is PanelProject {
  return (
    !!project &&
    typeof project.id === "string" &&
    !!project.id.trim() &&
    typeof project.name === "string" &&
    typeof project.ownerId === "string" &&
    typeof project.statusId === "string" &&
    typeof project.dueDate === "string" &&
    typeof project.description === "string" &&
    Number.isSafeInteger(project.completed) &&
    project.completed >= 0 &&
    Number.isSafeInteger(project.total) &&
    project.total >= 0
  )
}
export function usePanelOpen(
  open: boolean | undefined,
  onOpenChange?: (open: boolean) => void,
) {
  const [localOpen, setLocalOpen] = useState(false)
  function change(value: boolean) {
    if (open === undefined) setLocalOpen(value)
    onOpenChange?.(value)
  }
  return [open ?? localOpen, change] as const
}
export function validPanelGoal(value: number) {
  return (
    Number.isSafeInteger(value) &&
    value >= 20 &&
    value <= 200 &&
    (value - 20) % 10 === 0
  )
}
export function PanelResult({
  request,
  retry,
  disabled = false,
}: {
  request: { busy: boolean; error: string }
  retry?: () => void
  disabled?: boolean
}) {
  if (request.busy)
    return (
      <p
        role="status"
        className="sul-panel-quiet"
      >
        Saving…
      </p>
    )
  return request.error ? (
    <FormFeedback
      tone="error"
      title="Could not process the action."
      onRetry={retry}
      busy={disabled}
    >
      {request.error}
    </FormFeedback>
  ) : null
}

/** Preserve the initially controlled open value and respond only to subsequent target changes. */
export function usePanelScopeReset(scope: string, reset: () => void) {
  const previous = useRef(scope)
  useEffect(() => {
    if (previous.current !== scope) {
      previous.current = scope
      reset()
    }
  }, [scope])
}
export function panelFocusTarget(
  trigger: HTMLButtonElement | null,
  fallback: HTMLElement | null,
) {
  ;(trigger && !trigger.disabled ? trigger : fallback)?.focus()
}
`,tr=`"use client"
import { useId, type ReactNode } from "react"
import { PanelRight } from "lucide-react"
import "./panel-example.css"
export function PanelExampleFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-panel-example"
      aria-labelledby={id}
    >
      <header className="sul-panel-heading">
        <PanelRight aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-panel-content">{children}</div>
      <p className="sul-panel-note">
        The default example uses screen memory. Connect persistence and query results from your service.
      </p>
    </section>
  )
}
`,nr=`.sul-panel-example {
  width: min(100%, var(--space-640));
  margin: 0 auto;
  min-width: 0;
  padding: var(--space-28);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  color: var(--foreground);
  background: var(--card);
}
.sul-panel-heading {
  margin-bottom: var(--space-24);
}
.sul-panel-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  background: var(--muted);
  border-radius: var(--radius);
}
.sul-panel-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-panel-heading p,
.sul-panel-quiet,
.sul-panel-note {
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-panel-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
  justify-items: start;
}
.sul-panel-summary {
  display: grid;
  gap: var(--space-10);
  padding: var(--space-20);
  min-width: 0;
  width: 100%;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.sul-panel-summary p {
  color: var(--muted-foreground);
}
.sul-panel-summary:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-panel-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}
.sul-panel-projects {
  display: grid;
  gap: var(--space-10);
  margin: 0;
  padding-left: var(--space-20);
  overflow-wrap: anywhere;
}
.sul-panel-sheet {
  width: min(100%, var(--space-440));
  max-width: 100%;
  height: 100dvh;
  padding: 0;
  gap: 0;
  color: var(--foreground);
}
.sul-panel-sheet [data-slot="sheet-header"] {
  padding: var(--space-28) var(--space-24) var(--space-20);
  border-bottom: var(--theme-border-width) solid var(--border);
  flex-shrink: 0;
}
.sul-panel-form {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
  overflow-y: auto;
}
.sul-panel-body {
  display: grid;
  align-content: start;
  gap: var(--space-22);
  padding: var(--space-24);
  min-width: 0;
  flex: 1;
  overflow-wrap: anywhere;
}
.sul-panel-body h3 {
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.6;
}
.sul-panel-details {
  display: grid;
  gap: var(--space-18);
}
.sul-panel-details > div {
  display: grid;
  grid-template-columns: var(--space-90) minmax(0, 1fr);
  gap: var(--space-16);
  line-height: 1.8;
}
.sul-panel-details dt {
  color: var(--muted-foreground);
}
.sul-panel-description {
  line-height: 1.9;
}
.sul-panel-field {
  display: grid;
  gap: var(--space-10);
  min-width: 0;
}
.sul-panel-field [data-slot="select-trigger"] {
  width: 100%;
}
.sul-panel-field > [role="alert"] {
  color: var(--foreground);
  font-size: var(--font-13);
  line-height: 1.8;
}
.sul-panel-check {
  display: flex;
  gap: var(--space-12);
  align-items: center;
  min-height: var(--space-44);
}
.sul-panel-check label {
  min-height: var(--space-44);
  display: inline-flex;
  align-items: center;
  line-height: 1.8;
}
.sul-panel-sheet [data-slot="sheet-footer"] {
  padding: var(--space-20) var(--space-24);
  border-top: var(--theme-border-width) solid var(--border);
  background: var(--background);
}
.sul-panel-example [data-slot="button"],
.sul-panel-sheet [data-slot="button"],
.sul-panel-drawer [data-slot="button"],
.sul-panel-sheet [data-slot="input"],
.sul-panel-sheet [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-panel-example [data-slot="button"],
.sul-panel-sheet [data-slot="button"],
.sul-panel-drawer [data-slot="button"] {
  white-space: normal;
  height: auto;
  padding-block: var(--space-10);
}
.sul-panel-drawer {
  max-height: 85dvh;
  overflow-y: auto;
  color: var(--foreground);
  border-radius: var(--radius) var(--radius) 0 0;
}
.sul-panel-drawer-inner {
  width: min(100%, var(--space-540));
  margin: 0 auto;
  min-width: 0;
}
.sul-panel-drawer [data-slot="drawer-header"] {
  padding: var(--space-24);
}
.sul-panel-drawer [data-slot="drawer-footer"] {
  padding: var(--space-20) var(--space-24);
}
.sul-panel-goal {
  display: grid;
  grid-template-columns: var(--space-44) minmax(0, 1fr) var(--space-44);
  align-items: center;
  gap: var(--space-16);
}
.sul-panel-goal output {
  display: grid;
  justify-items: center;
  font-size: var(--font-40);
  font-weight: 600;
}
.sul-panel-goal small {
  font-size: var(--font-14);
  font-weight: 400;
  color: var(--muted-foreground);
}
.sul-panel-goal-bars {
  display: flex;
  gap: var(--space-5);
  align-items: end;
  height: var(--space-120);
  min-width: 0;
}
.sul-panel-goal-bars i {
  flex: 1;
  background: var(--primary);
  min-width: 0;
  border-radius: calc(var(--radius) * 3 / 8) calc(var(--radius) * 3 / 8) 0 0;
}
.sul-panel-sheet [data-slot="alert-title"],
.sul-panel-drawer [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
@media (max-width: 600px) {
  .sul-panel-example {
    padding: var(--space-20);
  }
  .sul-panel-heading h3 {
    font-size: var(--font-20);
  }
  .sul-panel-body {
    padding: var(--space-20);
  }
}
`,E=[`DetailsSheet`,`EditSheet`,`FilterSheet`,`MobileDrawer`],D=[[`open / onOpenChange`,`boolean / function`,`Optionally controls opening. Reflect callback values when controlled. Closed by default.`],[`accountKey / resetKey / disabled`,`string / string / boolean`,`Changing the account, query target, or resetKey cancels the previous request and resets the draft. Disabling requests closure.`],[`PanelActionError / signal`,`User-safe error / AbortSignal`,`Explicitly pass only user-facing errors. Your application must honor signal to cancel the real request.`]];function O(e){let t=[{components:[`button`,`sheet`,`content-state`,`form-feedback`],docs:[`sheet`,`empty`],integration:`Pass project and owners/statuses for details. null means no selection; loading/error/onRetry represent your query state. This component calls no arbitrary API. Closing restores focus to the opening button.`,props:[[`project / owners / statuses`,`PanelProject | null / PanelChoice[]`,`Provide a stable project id, name, owner/status IDs, due date, completed/total tasks, and description.`],[`loading / error / onRetry`,`boolean / string / function`,`Connect application loading, safe errors, and retry.`],...D]},{components:[`button`,`sheet`,`input`,`label`,`select`,`form-feedback`],docs:[`sheet`,`input`,`select`],integration:`Resolve onSave(draft,{signal}) on success and throw on failure. Failure preserves the draft and panel. Update a controlled project in onProjectChange. Opening initializes the draft from the latest project; cancel leaves the original unchanged. Live updates for the same id do not overwrite an open draft; resetKey can reset it explicitly. Your server owns authorization and conflict validation.`,props:[[`project / onProjectChange`,`PanelProject | null / function`,`If omitted, the example project is managed in memory. For controlled values, reflect the new value in the success callback.`],[`owners / statuses`,`PanelChoice[]`,`Provide valid owners and statuses. Empty options or selections absent from the list prevent saving.`],[`onSave`,`(draft,{signal})=>Promise<void>|void`,`Validates a 1–40 character name, owner, and status before saving. Closing and duplicate submission are blocked while pending.`],...D]},{components:[`button`,`sheet`,`select`,`label`,`checkbox`,`form-feedback`],docs:[`sheet`,`select`,`checkbox`],integration:`A filter draft does not change current query criteria before Apply. Connect onApply(filters,{signal}) and reflect controlled values through onValueChange after success. Filters all supplied projects in memory, not server pages. Pass real projects and currentUserId for My projects; real user IDs are never replaced with sample values.`,props:[[`projects / statuses / currentUserId`,`FilterProject[] / PanelChoice[] / string`,`Provide query data, status options, and the real user ID for the My projects filter.`],[`value / onValueChange`,`PanelFilters / function`,`statusId:null includes all statuses; mineOnly includes only the current user's records. Cancel preserves the applied values.`],[`onApply`,`(filters,{signal})=>Promise<void>|void`,`Updates applied criteria only after success. Failure preserves the draft for retry.`],...D]},{components:[`button`,`drawer`,`form-feedback`],docs:[`drawer`,`button`],integration:`Optionally control value/onValueChange and connect real persistence in onSave(goal,{signal}). Targets range from 20 to 200 in increments of 10. Out-of-range controlled values are not silently replaced; adjustments are blocked. Cancel preserves the original. While saving, dragging, outside-click closure, Escape closure, and duplicate saves are blocked.`,props:[[`value / onValueChange`,`number / function`,`A target of 20–200 in increments of 10. If omitted, the JSON example target is managed in memory.`],[`onSave`,`(goal,{signal})=>Promise<void>|void`,`Updates the value and closes after save success. Failure preserves the adjusted target and error.`],...D]}][e];if(!t)throw Error(`Unknown panel guide: `+e);return{...t,summary:E[e]+`Keep all six files together: Example.tsx, panel-shared.tsx, PanelExampleFrame.tsx, panel-example.css, and the selected sample JSON and schema. They use the same source as the preview.`,source:`src/components/examples/`+E[e]+`Example.tsx`}}var rr=`"use client"
import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingPlans,
  formatBillingAmount,
  useBillingRequest,
  type BillingPlan,
  type BillingPeriod,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/plan-comparison.samples.json"
export { BillingActionError } from "./billing-shared"
export type PlanComparisonProps = {
  plans?: readonly BillingPlan[]
  period?: BillingPeriod
  onPeriodChange?: (period: BillingPeriod) => void
  selectedPlanId?: string | null
  onSelectedPlanIdChange?: (id: string | null) => void
  onSelect?: (
    plan: BillingPlan,
    period: BillingPeriod,
    context: BillingRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  disabled?: boolean
}
export default function PlanComparisonExample({
  plans = sampleData.plans,
  period,
  onPeriodChange,
  selectedPlanId,
  onSelectedPlanIdChange,
  onSelect,
  accountKey = "demo",
  disabled = false,
}: PlanComparisonProps = {}) {
  const entries = billingPlans(plans)
  const [localPeriod, setLocalPeriod] = useState<BillingPeriod>("monthly")
  const [localSelection, setLocalSelection] = useState<string | null>(null)
  const [lastId, setLastId] = useState("")
  const cycle = period ?? localPeriod
  const selected =
    selectedPlanId === undefined ? localSelection : selectedPlanId
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, cycle, entries]),
  )
  useEffect(() => {
    setLocalSelection(null)
    setLocalPeriod("monthly")
  }, [accountKey])
  function choose(id: string) {
    const plan = entries.find((entry) => entry.id === id)
    if (!plan) return
    setLastId(id)
    void request.run(
      (context) => onSelect?.(plan, cycle, context),
      () => {
        if (selectedPlanId === undefined) setLocalSelection(id)
        onSelectedPlanIdChange?.(id)
      },
    )
  }
  function changePeriod(value: string) {
    if (value !== "monthly" && value !== "annual") return
    request.cancel()
    if (period === undefined) setLocalPeriod(value)
    onPeriodChange?.(value)
    if (selectedPlanId === undefined) setLocalSelection(null)
    onSelectedPlanIdChange?.(null)
  }
  return (
    <BillingExampleFrame
      title="A plan that grows with your team."
      description="Compare monthly/annual prices and each plan's features."
      wide
      demo={!onSelect}
    >
      <ToggleGroup
        type="single"
        variant="outline"
        value={cycle}
        onValueChange={changePeriod}
        disabled={disabled || request.busy}
        aria-label="Billing cycle"
      >
        <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
        <ToggleGroupItem value="annual">Annual</ToggleGroupItem>
      </ToggleGroup>
      <div className="sul-billing-plans">
        {entries.map((plan) => (
          <article
            className="sul-billing-plan"
            key={plan.id}
            data-selected={selected === plan.id}
          >
            <div className="sul-billing-tools">
              <h4>{plan.name}</h4>
              {plan.recommended && <Badge variant="secondary">Recommended</Badge>}
            </div>
            <p className="sul-billing-price">
              {formatBillingAmount(
                cycle === "annual"
                  ? plan.annualMonthlyPrice
                  : plan.monthlyPrice,
                plan.currency,
              )}
              <small>/month</small>
            </p>
            <p className="sul-billing-quiet">
              {cycle === "annual"
                ? "Annual total " +
                  formatBillingAmount(
                    plan.annualMonthlyPrice * 12,
                    plan.currency,
                  )
                : "Monthly charge"}
            </p>
            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <Check aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              type="button"
              variant={plan.recommended ? "default" : "outline"}
              aria-pressed={selected === plan.id}
              disabled={disabled || request.busy}
              onClick={() => choose(plan.id)}
            >
              {selected === plan.id
                ? plan.name + " Selected"
                : plan.name + " Select"}
            </Button>
          </article>
        ))}
      </div>
      {!entries.length && <p role="status">No plans to display.</p>}
      <BillingResult
        request={request}
        retry={() => choose(lastId)}
        disabled={disabled}
        success="Plan selection complete."
      />
    </BillingExampleFrame>
  )
}
`,ir=`"use client"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingPlans,
  formatBillingAmount,
  useBillingRequest,
  type BillingPlan,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/change-plan.samples.json"
export { BillingActionError } from "./billing-shared"
export type ChangePlanProps = {
  plans?: readonly BillingPlan[]
  currentPlanId?: string
  onCurrentPlanIdChange?: (id: string) => void
  onChangePlan?: (
    plan: BillingPlan,
    context: BillingRequestContext,
  ) => Promise<void> | void
  effectiveDateLabel?: string
  accountKey?: string
  disabled?: boolean
}
export default function ChangePlanExample({
  plans = sampleData.plans,
  currentPlanId,
  onCurrentPlanIdChange,
  onChangePlan,
  effectiveDateLabel,
  accountKey = "demo",
  disabled = false,
}: ChangePlanProps = {}) {
  const fieldId = useId()
  const entries = billingPlans(plans)
  const [localCurrent, setLocalCurrent] = useState(sampleData.currentPlanId)
  const [targetId, setTargetId] = useState(sampleData.targetPlanId)
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const status = useRef<HTMLDivElement>(null)
  const currentId = currentPlanId ?? localCurrent
  const current = entries.find((plan) => plan.id === currentId)
  const target =
    entries.find((plan) => plan.id === targetId) ??
    entries.find((plan) => plan.id !== currentId) ??
    entries[0]
  const signature = JSON.stringify([accountKey, currentId, target?.id, entries])
  const request = useBillingRequest(disabled, signature)
  useEffect(() => {
    setOpen(false)
  }, [signature, disabled])
  useEffect(() => {
    setLocalCurrent(sampleData.currentPlanId)
    setTargetId(sampleData.targetPlanId)
  }, [accountKey])
  function apply() {
    if (!current || !target || current.id === target.id) return
    void request.run(
      (context) => onChangePlan?.(target, context),
      () => {
        if (currentPlanId === undefined) setLocalCurrent(target.id)
        onCurrentPlanIdChange?.(target.id)
        setOpen(false)
      },
    )
  }
  return (
    <BillingExampleFrame
      title="Review at a glance before changing plans."
      description="Compare the current and target plans, then apply a change."
      demo={!onChangePlan}
    >
      <div
        ref={status}
        tabIndex={-1}
        className="sul-billing-summary"
        aria-label="Current plan status"
      >
        <span>Current plan</span>
        <strong>{current?.name ?? "Check the current plan."}</strong>
      </div>
      <div className="sul-billing-field">
        <Label htmlFor={fieldId}>New plan</Label>
        <Select
          value={target?.id ?? ""}
          onValueChange={setTargetId}
          disabled={disabled || request.busy || !entries.length}
        >
          <SelectTrigger id={fieldId}>
            <SelectValue placeholder="No plan" />
          </SelectTrigger>
          <SelectContent>
            {entries.map((plan) => (
              <SelectItem
                value={plan.id}
                key={plan.id}
              >
                {plan.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {target && (
        <div className="sul-billing-summary">
          <span>New monthly price</span>
          <strong>
            {formatBillingAmount(target.monthlyPrice, target.currency)}
          </strong>
          <span>Effective date</span>
          <span>
            {effectiveDateLabel ??
              (onChangePlan
                ? "Determined by the service's application policy"
                : "Now · Example state only")}
          </span>
        </div>
      )}
      <Button
        type="button"
        ref={button}
        disabled={
          disabled ||
          request.busy ||
          !current ||
          !target ||
          current.id === target.id
        }
        onClick={() => {
          request.cancel()
          setOpen(true)
        }}
      >
        Review changes
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={(value) => {
          if (!request.busy) {
            setOpen(value)
            if (!value) request.cancel()
          }
        }}
      >
        <AlertDialogContent
          className="sul-billing-dialog"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            ;(button.current && !button.current.disabled
              ? button.current
              : status.current
            )?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {target?.name} switch to this plan?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {current?.name}in {target?.name}will be changed to.{" "}
              {onChangePlan
                ? "Requests a change from the connected service and closes after success."
                : "Only the example state changes. No actual subscription or billing occurs."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <p className="sul-billing-price">
            {target &&
              formatBillingAmount(target.monthlyPrice, target.currency)}
            <small>/month</small>
          </p>
          <BillingResult request={request} />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={request.busy}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={disabled || request.busy}
              onClick={(event) => {
                event.preventDefault()
                apply()
              }}
            >
              {request.busy
                ? "Changing…"
                : request.error
                  ? "Retry change"
                  : onChangePlan
                    ? "Request plan change"
                    : "Apply demo plan"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </BillingExampleFrame>
  )
}
`,ar=`"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingRecords,
  useBillingRequest,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/usage-meter.samples.json"
export { BillingActionError } from "./billing-shared"
export type UsageMeter = {
  id: string
  label: string
  value: number
  limit: number | null
  unit: string
}
export function billingMeters(meters: readonly UsageMeter[]) {
  return billingRecords(meters).filter(
    (meter) =>
      Number.isFinite(meter.value) &&
      meter.value >= 0 &&
      (meter.limit === null ||
        (Number.isFinite(meter.limit) && meter.limit >= 0)),
  )
}
export type UsageMeterProps = {
  meters?: readonly UsageMeter[]
  onRequestIncrease?: (
    meter: UsageMeter,
    context: BillingRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  disabled?: boolean
}
export default function UsageMeterExample({
  meters,
  onRequestIncrease,
  accountKey = "demo",
  disabled = false,
}: UsageMeterProps = {}) {
  const [localMeters, setLocalMeters] = useState<UsageMeter[]>(
    sampleData.meters,
  )
  const entries = billingMeters(meters ?? localMeters)
  const first = entries[0]
  const demo = meters === undefined && !onRequestIncrease
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, entries]),
  )
  useEffect(() => {
    setLocalMeters(sampleData.meters)
  }, [accountKey])
  function increase() {
    if (!first) return
    void request.run(
      (context) => onRequestIncrease?.(first, context),
      () => {
        if (demo)
          setLocalMeters((current) =>
            current.map((meter, index) =>
              index === 0
                ? { ...meter, limit: Math.max(200, meter.limit ?? 0) }
                : meter,
            ),
          )
      },
    )
  }
  return (
    <BillingExampleFrame
      title="Knowing your limits makes the next choice easier."
      description="Review current usage, limits, and warning states together."
      demo={demo}
    >
      <div className="sul-billing-meters">
        {entries.map((meter) => {
          const ratio =
            meter.limit && meter.limit > 0
              ? (meter.value / meter.limit) * 100
              : null
          return (
            <div
              key={meter.id}
              className="sul-billing-meter"
            >
              <div>
                <strong>{meter.label}</strong>
                <span>
                  {meter.value.toLocaleString()} /{" "}
                  {meter.limit === null
                    ? "Unlimited"
                    : meter.limit.toLocaleString()}{" "}
                  {meter.unit}
                </span>
              </div>
              {ratio !== null ? (
                <Progress
                  value={Math.min(100, ratio)}
                  aria-label={meter.label + " Usage"}
                  aria-valuetext={
                    meter.value + " / " + meter.limit + " " + meter.unit
                  }
                />
              ) : (
                <p className="sul-billing-quiet">
                  {meter.limit === null
                    ? "Unlimited usage."
                    : "No usage limit is configured."}
                </p>
              )}
              {ratio !== null && ratio >= 90 && (
                <p
                  role="status"
                  className="sul-billing-warning"
                >
                  {meter.label} of the limit {Math.round(ratio)}% used.
                  {ratio > 100 ? " Limit exceeded." : ""}
                </p>
              )}
            </div>
          )
        })}
      </div>
      {!entries.length && <p role="status">No usage to display.</p>}
      {demo && first && (
        <div className="sul-billing-tools">
          <Button
            type="button"
            variant="outline"
            disabled={
              disabled ||
              request.busy ||
              (first.limit !== null && first.value >= first.limit)
            }
            onClick={() =>
              setLocalMeters((current) =>
                current.map((meter, index) =>
                  index === 0
                    ? {
                        ...meter,
                        value: Math.min(
                          meter.value + 5,
                          meter.limit ?? Infinity,
                        ),
                      }
                    : meter,
                ),
              )
            }
          >
            Add 5
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={disabled || request.busy}
            onClick={() =>
              setLocalMeters((current) =>
                current.map((meter, index) =>
                  index === 0 ? { ...meter, value: 95, limit: 100 } : meter,
                ),
              )
            }
          >
            Show near-limit usage
          </Button>
        </div>
      )}
      {(demo || onRequestIncrease) && (
        <Button
          type="button"
          disabled={
            disabled || request.busy || !first || (demo && first.limit === 200)
          }
          onClick={increase}
        >
          {demo ? "Try increasing the limit" : "Request limit increase"}
        </Button>
      )}
      <BillingResult
        request={request}
        retry={increase}
        disabled={disabled}
        success={
          demo ? "Example limit changed." : "Limit-change request sent."
        }
      />
    </BillingExampleFrame>
  )
}
`,or=`"use client"
import { useState } from "react"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingRecords,
  formatBillingAmount,
  validBillingDate,
  useBillingRequest,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/invoice-history.samples.json"
export { BillingActionError } from "./billing-shared"
export type BillingInvoice = {
  id: string
  date: string
  description: string
  amount: number
  currency: string
  status: "paid" | "pending" | "void"
}
export function billingInvoices(invoices: readonly BillingInvoice[]) {
  return billingRecords(invoices).filter(
    (invoice) =>
      Number.isFinite(invoice.amount) &&
      validBillingDate(invoice.date) &&
      /^[A-Z]{3}$/.test(invoice.currency) &&
      ["paid", "pending", "void"].includes(invoice.status),
  )
}
const labels = { all: "All", paid: "Paid", pending: "Pending", void: "Cancel" }
export type InvoiceFilter = keyof typeof labels
export function sampleInvoiceText(invoice: BillingInvoice) {
  return (
    "Sample invoice (not a real receipt)\\n" +
    invoice.id +
    "\\nDate: " +
    invoice.date +
    "\\nContent: " +
    invoice.description +
    "\\nAmount: " +
    formatBillingAmount(invoice.amount, invoice.currency) +
    "\\nStatus: " +
    labels[invoice.status] +
    "\\nA sample generated from a UI example.\\n"
  )
}
export type InvoiceHistoryProps = {
  invoices?: readonly BillingInvoice[]
  statusFilter?: InvoiceFilter
  onStatusFilterChange?: (value: InvoiceFilter) => void
  onDownload?: (
    invoice: BillingInvoice,
    context: BillingRequestContext,
  ) => Promise<void> | void
  accountKey?: string
  disabled?: boolean
}
export default function InvoiceHistoryExample({
  invoices = sampleData.invoices as BillingInvoice[],
  statusFilter,
  onStatusFilterChange,
  onDownload,
  accountKey = "demo",
  disabled = false,
}: InvoiceHistoryProps = {}) {
  const entries = billingInvoices(invoices)
  const [localFilter, setLocalFilter] = useState<InvoiceFilter>("all")
  const [lastId, setLastId] = useState("")
  const filter = statusFilter ?? localFilter
  const visible = entries.filter(
    (invoice) => filter === "all" || invoice.status === filter,
  )
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, entries]),
  )
  function download(id: string) {
    const invoice = entries.find((entry) => entry.id === id)
    if (!invoice) return
    setLastId(id)
    void request.run(async (context) => {
      if (onDownload) {
        await onDownload(invoice, context)
        return
      }
      const url = URL.createObjectURL(
        new Blob(["\\ufeff" + sampleInvoiceText(invoice)], {
          type: "text/plain;charset=utf-8",
        }),
      )
      try {
        const link = document.createElement("a")
        link.href = url
        link.download =
          "sample-" +
          invoice.id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80) +
          ".txt"
        link.click()
      } finally {
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }
    })
  }
  return (
    <BillingExampleFrame
      title="A clear view of past payments."
      description="Filter by status and inspect invoice history."
      wide
      demo={!onDownload}
    >
      <div className="sul-billing-tools">
        <span>Invoice {visible.length} records</span>
        <Select
          value={filter}
          disabled={disabled || request.busy}
          onValueChange={(value) => {
            const next = value as InvoiceFilter
            if (!Object.hasOwn(labels, next)) return
            if (statusFilter === undefined) setLocalFilter(next)
            onStatusFilterChange?.(next)
          }}
        >
          <SelectTrigger aria-label="Invoice status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(labels).map(([key, label]) => (
              <SelectItem
                value={key}
                key={key}
              >
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <ul className="sul-billing-invoices">
        {visible.map((invoice) => (
          <li key={invoice.id}>
            <div>
              <strong>{invoice.id}</strong>
              <small>
                {invoice.date} · {invoice.description}
              </small>
            </div>
            <Badge
              variant={invoice.status === "pending" ? "secondary" : "outline"}
            >
              {labels[invoice.status]}
            </Badge>
            <strong>
              {formatBillingAmount(invoice.amount, invoice.currency)}
            </strong>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={
                invoice.id +
                (onDownload ? " Download invoice" : " Download sample invoice")
              }
              disabled={disabled || request.busy}
              onClick={() => download(invoice.id)}
            >
              <Download aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      {!visible.length && (
        <p role="status">
          {entries.length
            ? "No invoices match the filters."
            : "No invoices to display."}
        </p>
      )}
      <BillingResult
        request={request}
        retry={() => download(lastId)}
        disabled={disabled}
        success={
          onDownload
            ? "Invoice request processed."
            : "Sample invoice downloaded."
        }
      />
    </BillingExampleFrame>
  )
}
`,sr=`"use client"
import { useEffect, useId, useRef, useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { BillingExampleFrame } from "./BillingExampleFrame"
import {
  BillingResult,
  billingRecords,
  useBillingRequest,
  type BillingRequestContext,
} from "./billing-shared"
import sampleData from "@/sample-data/previews/payment-methods.samples.json"
export { BillingActionError } from "./billing-shared"
export type PaymentMethod = { id: string; brand: string; last4: string }
export function billingMethods(methods: readonly PaymentMethod[]) {
  return billingRecords(methods).filter(
    (method) =>
      typeof method.brand === "string" &&
      method.brand.trim() &&
      typeof method.last4 === "string" &&
      /^\\d{4}$/.test(method.last4),
  )
}
export type PaymentMethodsProps = {
  methods?: readonly PaymentMethod[]
  onMethodsChange?: (methods: PaymentMethod[]) => void
  defaultMethodId?: string | null
  onDefaultMethodIdChange?: (id: string) => void
  onSetDefault?: (
    method: PaymentMethod,
    context: BillingRequestContext,
  ) => Promise<void> | void
  onRemove?: (
    method: PaymentMethod,
    context: BillingRequestContext,
  ) => Promise<void> | void
  onAdd?: (
    context: BillingRequestContext,
  ) => Promise<PaymentMethod> | PaymentMethod
  accountKey?: string
  disabled?: boolean
}
export default function PaymentMethodsExample({
  methods,
  onMethodsChange,
  defaultMethodId,
  onDefaultMethodIdChange,
  onSetDefault,
  onRemove,
  onAdd,
  accountKey = "demo",
  disabled = false,
}: PaymentMethodsProps = {}) {
  const id = useId()
  const [localMethods, setLocalMethods] = useState<PaymentMethod[]>(
    sampleData.methods,
  )
  const [localDefault, setLocalDefault] = useState(sampleData.defaultMethodId)
  const [removeId, setRemoveId] = useState<string | null>(null)
  const [lastAction, setLastAction] = useState<{
    kind: "default" | "remove" | "add"
    id?: string
  }>({ kind: "add" })
  const sequence = useRef(0)
  const region = useRef<HTMLDivElement>(null)
  const entries = billingMethods(methods ?? localMethods)
  const chosen = defaultMethodId === undefined ? localDefault : defaultMethodId
  const primary =
    chosen === null
      ? null
      : (entries.find((method) => method.id === chosen)?.id ??
        entries[0]?.id ??
        null)
  const removed = entries.find((method) => method.id === removeId)
  const controlled = methods !== undefined
  const request = useBillingRequest(
    disabled,
    JSON.stringify([accountKey, entries, primary]),
  )
  useEffect(() => {
    setRemoveId(null)
  }, [accountKey, disabled])
  useEffect(() => {
    setLocalMethods(sampleData.methods)
    setLocalDefault(sampleData.defaultMethodId)
    sequence.current = 0
  }, [accountKey])
  useEffect(() => {
    if (removeId && !removed) setRemoveId(null)
  }, [removeId, removed])
  function update(next: PaymentMethod[]) {
    if (!controlled) setLocalMethods(next)
    onMethodsChange?.(next)
  }
  function act(kind: "default" | "remove" | "add", methodId?: string) {
    const method = entries.find((entry) => entry.id === methodId)
    if (
      kind !== "add" &&
      (!method || (kind === "remove" && method.id === primary))
    )
      return
    if (
      controlled &&
      ((kind === "add" && !onAdd) ||
        (kind === "default" && !onSetDefault) ||
        (kind === "remove" && !onRemove))
    )
      return
    setLastAction({ kind, id: methodId })
    let created: PaymentMethod | undefined
    void request.run(
      async (context) => {
        if (kind === "default") await onSetDefault?.(method!, context)
        else if (kind === "remove") await onRemove?.(method!, context)
        else {
          created = onAdd
            ? await onAdd(context)
            : {
                id: "demo-added-" + ++sequence.current,
                brand: "Visa",
                last4: String(1000 + sequence.current * 137).slice(-4),
              }
          if (
            !created ||
            billingMethods([created]).length !== 1 ||
            entries.some((entry) => entry.id === created!.id)
          )
            throw new Error("Invalid payment method")
        }
      },
      () => {
        if (kind === "default") {
          if (defaultMethodId === undefined) setLocalDefault(method!.id)
          onDefaultMethodIdChange?.(method!.id)
        }
        if (kind === "remove") {
          update(entries.filter((entry) => entry.id !== methodId))
          setRemoveId(null)
        }
        if (kind === "add") {
          update([...entries, created!])
          if (!entries.length) {
            if (defaultMethodId === undefined) setLocalDefault(created!.id)
            onDefaultMethodIdChange?.(created!.id)
          }
        }
        requestAnimationFrame(() => region.current?.focus())
      },
    )
  }
  return (
    <BillingExampleFrame
      title="Manage payment methods easily."
      description="Check the default method and only the last four digits of registered cards."
      demo={!onAdd && !onRemove && !onSetDefault}
    >
      <div
        ref={region}
        tabIndex={-1}
        className="sul-billing-methods"
        aria-label="Payment-method list"
      >
        <RadioGroup
          value={primary ?? ""}
          aria-label="Default payment method"
          onValueChange={(value) => act("default", value)}
          disabled={disabled || request.busy || (controlled && !onSetDefault)}
        >
          {entries.map((method) => (
            <div
              className="sul-billing-method"
              key={method.id}
            >
              <Label
                htmlFor={id + "-" + method.id}
                className="sul-billing-method-choice"
              >
                <RadioGroupItem
                  id={id + "-" + method.id}
                  value={method.id}
                  aria-label={
                    method.brand + " " + method.last4 + " Set as default card"
                  }
                />
                <span>
                  <strong>
                    {method.brand} · •••• {method.last4}
                  </strong>
                  <small>
                    {primary === method.id
                      ? "Default payment method"
                      : "Registered payment methods"}
                  </small>
                </span>
                {primary === method.id && (
                  <Badge variant="secondary">Default</Badge>
                )}
              </Label>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={
                  disabled ||
                  request.busy ||
                  primary === method.id ||
                  (controlled && !onRemove)
                }
                aria-label={method.last4 + " Delete card"}
                onClick={() => {
                  request.cancel()
                  setRemoveId(method.id)
                }}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          ))}
        </RadioGroup>
        {!entries.length && <p role="status">No payment methods registered.</p>}
      </div>
      {(!controlled || onAdd) && (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || request.busy}
          onClick={() => act("add")}
        >
          <Plus aria-hidden="true" />
          {onAdd ? "Add payment method" : "Add example card"}
        </Button>
      )}
      {!removeId && (
        <BillingResult
          request={request}
          retry={() => act(lastAction.kind, lastAction.id)}
          disabled={disabled}
          success="Payment-method information processed."
        />
      )}
      <AlertDialog
        open={!!removed}
        onOpenChange={(value) => {
          if (!value && !request.busy) {
            setRemoveId(null)
            request.cancel()
          }
        }}
      >
        <AlertDialogContent
          className="sul-billing-dialog"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            region.current?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this payment method?</AlertDialogTitle>
            <AlertDialogDescription>
              {removed?.brand} · •••• {removed?.last4} Removes the card from the list. Choose another default payment method first.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <BillingResult request={request} />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={request.busy}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={disabled || request.busy}
              onClick={(event) => {
                event.preventDefault()
                act("remove", removeId ?? undefined)
              }}
            >
              {request.busy
                ? "Deleting…"
                : request.error
                  ? "Retry deletion"
                  : "Confirm card deletion"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </BillingExampleFrame>
  )
}
`,cr=`"use client"

import { FormFeedback } from "@/components/ui/form-feedback"
import { useCallback, useEffect, useRef, useState } from "react"

export type BillingRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class BillingActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function useBillingRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: BillingRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof BillingActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function billingRecords<T extends { id: string }>(
  records: readonly T[],
): T[] {
  const seen = new Set<string>()
  return records.filter((record) => {
    if (
      !record ||
      typeof record.id !== "string" ||
      !record.id.trim() ||
      seen.has(record.id)
    )
      return false
    seen.add(record.id)
    return true
  })
}

/** Sample-only delay. Connect the signal to the real request in your application. */
export function billingDemoDelay(signal: AbortSignal, milliseconds = 700) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Canceled", "AbortError"))
      return
    }
    const abort = () => {
      clearTimeout(timer)
      reject(new DOMException("Canceled", "AbortError"))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort)
      resolve()
    }, milliseconds)
    signal.addEventListener("abort", abort, { once: true })
  })
}

export type BillingPeriod = "monthly" | "annual"
export type BillingPlan = {
  id: string
  name: string
  monthlyPrice: number
  annualMonthlyPrice: number
  currency: string
  features: readonly string[]
  recommended?: boolean
}
export function billingPlans(plans: readonly BillingPlan[]) {
  return billingRecords(plans).filter(
    (plan) =>
      typeof plan.name === "string" &&
      plan.name.trim() &&
      Number.isFinite(plan.monthlyPrice) &&
      plan.monthlyPrice >= 0 &&
      Number.isFinite(plan.annualMonthlyPrice) &&
      plan.annualMonthlyPrice >= 0 &&
      typeof plan.currency === "string" &&
      /^[A-Z]{3}$/.test(plan.currency) &&
      Array.isArray(plan.features),
  )
}
export function formatBillingAmount(value: number, currency = "KRW") {
  if (!Number.isFinite(value)) return "Check amount"
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(value)
  } catch {
    return "Check currency"
  }
}
export function validBillingDate(value: string) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value)
  if (!match) return false
  const date = new Date(0)
  date.setUTCFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  date.setUTCHours(0, 0, 0, 0)
  return (
    date.getUTCFullYear() === Number(match[1]) &&
    date.getUTCMonth() === Number(match[2]) - 1 &&
    date.getUTCDate() === Number(match[3])
  )
}
export function BillingResult({
  request,
  retry,
  disabled = false,
  success,
}: {
  request: { busy: boolean; error: string; status: string }
  retry?: () => void
  disabled?: boolean
  success?: string
}) {
  if (request.busy)
    return (
      <p
        role="status"
        className="sul-billing-quiet"
      >
        Processing…
      </p>
    )
  if (request.error)
    return (
      <FormFeedback
        tone="error"
        title="Could not process the action."
        onRetry={retry}
        busy={disabled}
      >
        {request.error}
      </FormFeedback>
    )
  return request.status === "success" && success ? (
    <FormFeedback
      tone="success"
      title={success}
    />
  ) : null
}
`,lr=`"use client"
import { useId, type ReactNode } from "react"
import { CreditCard } from "lucide-react"
import "./billing-example.css"
export function BillingExampleFrame({
  title,
  description,
  children,
  wide = false,
  demo = true,
}: {
  title: string
  description: string
  children: ReactNode
  wide?: boolean
  demo?: boolean
}) {
  const id = useId()
  return (
    <section
      className="sul-billing-example"
      data-wide={wide}
      aria-labelledby={id}
    >
      <header className="sul-billing-heading">
        <CreditCard aria-hidden="true" />
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-billing-content">{children}</div>
      <p className="sul-billing-note">
        {demo
          ? "Fictional data and example amounts. No actual payment occurs."
          : "Check the connected service for processing results and the effective date."}
      </p>
    </section>
  )
}
`,ur=`.sul-billing-example {
  width: min(100%, var(--space-660));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  color: var(--foreground);
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
}
.sul-billing-example[data-wide="true"] {
  width: min(100%, var(--space-1120));
}
.sul-billing-heading {
  margin-bottom: var(--space-24);
}
.sul-billing-heading > svg {
  width: var(--space-40);
  height: var(--space-40);
  padding: var(--space-10);
  margin-bottom: var(--space-18);
  border-radius: var(--radius);
  background: var(--muted);
}
.sul-billing-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-23);
  font-weight: 600;
  line-height: 1.6;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
.sul-billing-heading p,
.sul-billing-quiet,
.sul-billing-note {
  color: var(--muted-foreground);
  line-height: 1.8;
  overflow-wrap: anywhere;
  font-size: var(--font-14);
}
.sul-billing-content {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}
.sul-billing-example [data-slot="button"],
.sul-billing-example [data-slot="toggle-group-item"],
.sul-billing-example [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}
.sul-billing-example [data-slot="button"] {
  white-space: normal;
  height: auto;
  padding-top: var(--space-10);
  padding-bottom: var(--space-10);
}
.sul-billing-content > [data-slot="button"],
.sul-billing-content > [data-slot="toggle-group"] {
  justify-self: start;
  max-width: 100%;
}
.sul-billing-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  min-width: 0;
}
.sul-billing-tools [data-slot="select-trigger"] {
  width: min(100%, var(--space-180));
}
.sul-billing-plans {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--space-220)), 1fr)
  );
  gap: var(--space-16);
  min-width: 0;
}
.sul-billing-plan {
  display: flex;
  flex-direction: column;
  gap: var(--space-16);
  padding: var(--space-22);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  min-width: 0;
}
.sul-billing-plan[data-selected="true"] {
  border-color: var(--primary);
  outline: var(--space-1) solid var(--primary);
}
.sul-billing-plan h4 {
  font-size: var(--font-20);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.sul-billing-price {
  font-size: clamp(var(--font-24), 3vw, var(--font-32));
  font-weight: 650;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.sul-billing-price small {
  margin-left: var(--space-6);
  font-size: var(--font-14);
  font-weight: 400;
  color: var(--muted-foreground);
}
.sul-billing-plan ul {
  display: grid;
  gap: var(--space-12);
  padding: 0;
  margin: 0 0 var(--space-8);
  list-style: none;
  flex: 1;
}
.sul-billing-plan li {
  display: flex;
  gap: var(--space-8);
  align-items: flex-start;
  overflow-wrap: anywhere;
  line-height: 1.7;
  font-size: var(--font-14);
}
.sul-billing-plan li svg {
  flex-shrink: 0;
  width: var(--space-16);
  height: var(--space-16);
  margin-top: var(--space-4);
}
.sul-billing-plan button {
  width: 100%;
}
.sul-billing-field {
  display: grid;
  gap: var(--space-10);
}
.sul-billing-field [data-slot="select-trigger"] {
  width: 100%;
}
.sul-billing-summary {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-16);
  padding: var(--space-20);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
  overflow-wrap: anywhere;
}
.sul-billing-summary strong {
  text-align: end;
}
.sul-billing-summary > span {
  line-height: 1.7;
}
.sul-billing-meters {
  display: grid;
  gap: var(--space-28);
}
.sul-billing-meter {
  display: grid;
  gap: var(--space-12);
}
.sul-billing-meter > div:first-child {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-10);
}
.sul-billing-warning {
  color: var(--foreground);
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.sul-billing-invoices {
  display: grid;
  list-style: none;
  margin: 0;
  padding: 0;
}
.sul-billing-invoices > li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto var(--space-44);
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-18) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  min-width: 0;
}
.sul-billing-invoices > li > div {
  display: grid;
  gap: var(--space-6);
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-billing-invoices small,
.sul-billing-method small {
  color: var(--muted-foreground);
  line-height: 1.7;
  font-size: var(--font-13);
}
.sul-billing-invoices strong {
  overflow-wrap: anywhere;
}
.sul-billing-methods {
  min-width: 0;
}
.sul-billing-method {
  display: flex;
  gap: var(--space-10);
  align-items: center;
  min-width: 0;
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-billing-method-choice {
  display: flex;
  flex: 1;
  align-items: center;
  flex-wrap: wrap;
  min-height: var(--space-44);
  gap: var(--space-12);
  min-width: 0;
  cursor: pointer;
}
.sul-billing-method-choice > span {
  display: grid;
  gap: var(--space-6);
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-billing-method-choice strong {
  line-height: 1.7;
}
.sul-billing-summary:focus-visible,
.sul-billing-methods:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-billing-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}
.sul-billing-dialog {
  color: var(--foreground);
  border-radius: var(--radius);
  overflow-wrap: anywhere;
}
.sul-billing-dialog button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  white-space: normal;
}
.sul-billing-example [data-slot="alert-title"],
.sul-billing-dialog [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
@media (max-width: 600px) {
  .sul-billing-example {
    padding: var(--space-20);
  }
  .sul-billing-heading h3 {
    font-size: var(--font-20);
  }
  .sul-billing-plans {
    grid-template-columns: minmax(0, 1fr);
  }
  .sul-billing-invoices > li {
    grid-template-columns: minmax(0, 1fr) var(--space-44);
    gap: var(--space-10);
  }
  .sul-billing-invoices > li > div {
    grid-column: 1;
  }
  .sul-billing-invoices > li > button {
    grid-column: 2;
    grid-row: 1 / span 3;
  }
  .sul-billing-invoices > li > [data-slot="badge"] {
    justify-self: start;
  }
  .sul-billing-method {
    padding: var(--space-12);
  }
}
`,k=[`PlanComparison`,`ChangePlan`,`UsageMeter`,`InvoiceHistory`,`PaymentMethods`],A=[[`accountKey / disabled`,`string / boolean`,`Update accountKey when the account changes. Previous requests are canceled and late results ignored. Your application must connect signal to the real request.`],[`BillingActionError`,`Error`,`Pass only user-safe error messages through this type. Ordinary exceptions use a safe fallback message.`]];function j(e){let t=[{components:[`button`,`badge`,`toggle-group`,`form-feedback`],docs:[`button`,`badge`,`toggle-group`],integration:`Provide plans with unique IDs. monthlyPrice is the monthly billed rate; annualMonthlyPrice is the monthly equivalent for an annual contract, whose total is twelve times that value. Period and selection may be controlled; reflect callbacks in controlled state. onSelect requests a plan; your application validates real subscriptions, taxes, discounts, and payment.`,props:[[`plans`,`readonly BillingPlan[]`,`Provide id, name, monthlyPrice, annualMonthlyPrice, currency, features, and optional recommended. The default JSON contains fictional prices.`],[`period / onPeriodChange`,`monthly | annual / function`,`Choose monthly or annual; changing the period requests deselection.`],[`selectedPlanId / onSelectedPlanIdChange`,`string | null / function`,`Controls the selection. Pass the new id after the operation succeeds.`],[`onSelect`,`(plan, period, {signal}) => Promise<void> | void`,`Connect plan selection to your service. Duplicate requests are blocked and failures support retry.`],...A]},{components:[`button`,`label`,`select`,`alert-dialog`,`form-feedback`],docs:[`select`,`alert-dialog`,`button`],integration:`Use currentPlanId and plans for the current plan and handle changes in onChangePlan(plan, {signal}). Cancel receives initial focus; update state and close only after confirmation succeeds. The server must validate billing, proration, taxes, and the effective date; provide accurate messaging through effectiveDateLabel.`,props:[[`plans / currentPlanId / onCurrentPlanIdChange`,`BillingPlan[] / string / function`,`Blocks changes if the current plan is absent from the list. Reflect controlled values in the success callback.`],[`onChangePlan`,`(plan, {signal}) => Promise<void> | void`,`Requests the change after confirmation. Failure preserves the dialog and error for retry.`],[`effectiveDateLabel`,`string`,`Provide the effective date determined by your service. The example does not calculate actual billing schedules.`],...A]},{components:[`button`,`progress`,`form-feedback`],docs:[`progress`,`button`],integration:`Displays supplied meters without arbitrarily increasing limits. onRequestIncrease reports a change request; your application must update meters even after success. Add, near-limit preview, and the 200-item limit appear only in the default in-memory demo. null means unlimited; 0 means no configured limit and is not used as a divisor.`,props:[[`meters`,`readonly UsageMeter[]`,`Provide id, label, value, limit, and unit. Negative or infinite usage and invalid limits are excluded. Text retains an over-limit ratio while only the bar is capped at 100%.`],[`onRequestIncrease`,`(meter, {signal}) => Promise<void> | void`,`Connect actual limit-change requests. This does not replace payment approval or server-side limit validation.`],...A]},{components:[`button`,`badge`,`select`,`form-feedback`],docs:[`select`,`badge`,`button`],integration:`invoices use YYYY-MM-DD dates, numeric amount, a currency code, and paid/pending/void status. Negative refunds are displayed too. Providing onDownload(invoice, {signal}) runs only your handler instead of creating a sample file. Validate invoice access and downloads on the server. The default download is an explicitly labeled text sample, not a real receipt.`,props:[[`invoices`,`readonly BillingInvoice[]`,`Provide unique id, date, description, amount, currency, and status. Invalid dates, amounts, and duplicate IDs are excluded.`],[`statusFilter / onStatusFilterChange`,`all | paid | pending | void / function`,`Controls the status filter. Counts are derived from the current list and filter.`],[`onDownload`,`(invoice, {signal}) => Promise<void> | void`,`Connect downloading. Failures support retry, and duplicate downloads are blocked while pending.`],...A]},{components:[`button`,`badge`,`radio-group`,`label`,`alert-dialog`,`form-feedback`],docs:[`radio-group`,`alert-dialog`,`button`],integration:`methods accepts only a provider-issued identifier, card brand, and last four digits. Never pass a full card number or security code to this component. onAdd runs the payment provider's secure setup flow and returns new metadata. Update the list only after changing or deleting a payment method succeeds. The default method cannot be deleted. In controlled mode, reflect the new value in the callback.`,props:[[`methods / onMethodsChange`,`readonly PaymentMethod[] / function`,`Provide id, brand, and last4. Empty or duplicate IDs and values that are not four digits are excluded.`],[`defaultMethodId / onDefaultMethodIdChange`,`string | null / function`,`Controls the default method. An ID missing from the list displays the first valid card; null means no default method.`],[`onSetDefault / onRemove`,`(method, {signal}) => Promise<void> | void`,`Connect default-method changes and deletion after confirmation.`],[`onAdd`,`({signal}) => Promise<PaymentMethod> | PaymentMethod`,`Returns newly registered metadata. Duplicate or invalid results are not treated as success.`],...A]}][e];if(!t)throw Error(`Unknown billing guide: `+e);return{...t,summary:k[e]+`Keep all six files together: Example.tsx, billing-shared.tsx, BillingExampleFrame.tsx, billing-example.css, and the selected sample JSON and schema. The preview and supplied code share the same source.`,source:`src/components/examples/`+k[e]+`Example.tsx`}}var dr=`"use client"

/** Keep the shared request helper, frame, CSS, and sample JSON together. */
import { useEffect, useRef, useState } from "react"
import { Folder, RefreshCw, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  useFeedbackRequest,
  feedbackDemoDelay,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/delete-confirmation.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type DeleteProject = { id: string; name: string; description: string }
export type DeleteConfirmationProps = {
  project?: DeleteProject
  deleted?: boolean
  onDeletedChange?: (deleted: boolean) => void
  onDelete?: (
    project: DeleteProject,
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  onRestore?: (
    project: DeleteProject,
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
}
export default function DeleteConfirmationExample({
  project = sampleData.project,
  deleted,
  onDeletedChange,
  onDelete,
  onRestore,
  onNotice,
  disabled = false,
}: DeleteConfirmationProps = {}) {
  const [localDeleted, setLocalDeleted] = useState(false)
  const [open, setOpen] = useState(false)
  const actionButton = useRef<HTMLButtonElement>(null)
  const projectStatus = useRef<HTMLDivElement>(null)
  const request = useFeedbackRequest(disabled, project.id)
  const removed = deleted ?? localDeleted
  useEffect(() => {
    setOpen(false)
    setLocalDeleted(false)
  }, [project.id])
  useEffect(() => {
    if (disabled || removed) setOpen(false)
  }, [disabled, removed])
  function update(value: boolean) {
    if (deleted === undefined) setLocalDeleted(value)
    onDeletedChange?.(value)
  }
  function remove() {
    if (removed || !project.id.trim()) return
    void request.run(
      (context) =>
        onDelete
          ? onDelete(project, context)
          : feedbackDemoDelay(context.signal),
      () => {
        update(true)
        setOpen(false)
        onNotice?.(
          onDelete
            ? "Project deleted."
            : "Example project deleted.",
        )
      },
    )
  }
  function restore() {
    void request.run(
      (context) => (onRestore ? onRestore(project, context) : undefined),
      () => {
        update(false)
        onNotice?.("Project restored.")
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="One more check for important actions."
      description="Compare how Cancel and Confirm behave."
    >
      <div
        className="sul-feedback-project"
        ref={projectStatus}
        tabIndex={-1}
        aria-label="Project status"
      >
        <Folder aria-hidden="true" />
        <div>
          <strong>
            {removed ? "Project deleted." : project.name}
          </strong>
          <p>{removed ? "Deletion completed." : project.description}</p>
        </div>
      </div>
      {removed ? (
        <Button
          ref={actionButton}
          type="button"
          variant="outline"
          disabled={disabled || request.busy || (!!onDelete && !onRestore)}
          onClick={restore}
        >
          <RefreshCw aria-hidden="true" />
          {request.busy ? "Restoring…" : "Restore project"}
        </Button>
      ) : (
        <Button
          ref={actionButton}
          type="button"
          variant="destructive"
          disabled={disabled || !project.id.trim()}
          onClick={() => {
            request.cancel()
            setOpen(true)
          }}
        >
          <Trash2 aria-hidden="true" />
          Open deletion dialog
        </Button>
      )}
      {removed && onDelete && !onRestore && (
        <p className="sul-feedback-quiet">
          A real restore handler is not connected.
        </p>
      )}
      {removed && request.error && (
        <FormFeedback
          tone="error"
          title="Could not restore."
          onRetry={restore}
        >
          {request.error}
        </FormFeedback>
      )}
      <AlertDialog
        open={open}
        onOpenChange={(value) => {
          if (!request.busy) {
            setOpen(value)
            if (!value) request.cancel()
          }
        }}
      >
        <AlertDialogContent
          className="sul-feedback-dialog"
          onEscapeKeyDown={(event) => {
            if (request.busy) event.preventDefault()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            ;(actionButton.current && !actionButton.current.disabled
              ? actionButton.current
              : projectStatus.current
            )?.focus()
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this project?</AlertDialogTitle>
            <AlertDialogDescription>
              {project.name} Deletes the project.{" "}
              {onDelete
                ? "Connected to a real service. Close the dialog after confirming deletion success."
                : "Only the example state changes; use Restore to view it again."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {request.error && (
            <FormFeedback
              tone="error"
              title="Could not delete."
            >
              {request.error}
            </FormFeedback>
          )}
          {request.busy && <p role="status">Deletion is in progress…</p>}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={request.busy}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="sul-feedback-danger"
              disabled={disabled || request.busy}
              onClick={(event) => {
                event.preventDefault()
                remove()
              }}
            >
              {request.busy
                ? "Deleting…"
                : request.error
                  ? "Retry deletion"
                  : onDelete
                    ? "Delete project"
                    : "Delete example project"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </FeedbackExampleFrame>
  )
}
`,ei=`"use client"

import { useRef, useState } from "react"
import { CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  feedbackRecords,
  useFeedbackRequest,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/notification-center.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type FeedbackNotification = {
  id: string
  title: string
  text: string
  time: string
}
export type NotificationCenterProps = {
  notifications?: readonly FeedbackNotification[]
  readIds?: readonly string[]
  onReadIdsChange?: (ids: string[]) => void
  unreadOnly?: boolean
  onUnreadOnlyChange?: (value: boolean) => void
  onMarkRead?: (
    ids: readonly string[],
    context: FeedbackRequestContext,
  ) => Promise<void> | void
  disabled?: boolean
}
export default function NotificationCenterExample({
  notifications = sampleData.notifications,
  readIds,
  onReadIdsChange,
  unreadOnly,
  onUnreadOnlyChange,
  onMarkRead,
  disabled = false,
}: NotificationCenterProps = {}) {
  const entries = feedbackRecords(notifications)
  const [localRead, setLocalRead] = useState<string[]>([])
  const [localFilter, setLocalFilter] = useState(false)
  const filterButton = useRef<HTMLButtonElement>(null)
  const lastIds = useRef<string[]>([])
  const request = useFeedbackRequest(
    disabled,
    JSON.stringify(entries.map((entry) => entry.id)),
  )
  const read = new Set(
    (readIds ?? localRead).filter((id) =>
      entries.some((entry) => entry.id === id),
    ),
  )
  const currentRead = useRef(read)
  currentRead.current = read
  const filtered = unreadOnly ?? localFilter
  const unread = entries.filter((entry) => !read.has(entry.id))
  const visible = filtered ? unread : entries
  function mark(ids: readonly string[]) {
    const targets = [...new Set(ids)].filter(
      (id) => entries.some((entry) => entry.id === id) && !read.has(id),
    )
    if (!targets.length) return
    lastIds.current = targets
    void request.run(
      (context) => onMarkRead?.(targets, context),
      () => {
        const next = [...new Set([...currentRead.current, ...targets])]
        if (readIds === undefined) setLocalRead(next)
        onReadIdsChange?.(next)
        if (filtered) requestAnimationFrame(() => filterButton.current?.focus())
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="Stay up to date with your team."
      description="Try marking notifications read and filtering unread messages."
    >
      <div className="sul-feedback-tools">
        <Button
          ref={filterButton}
          type="button"
          variant="outline"
          aria-pressed={filtered}
          disabled={disabled || request.busy}
          onClick={() => {
            if (unreadOnly === undefined) setLocalFilter(!filtered)
            onUnreadOnlyChange?.(!filtered)
          }}
        >
          Unread {unread.length}
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={disabled || request.busy || !unread.length}
          onClick={() => mark(unread.map((entry) => entry.id))}
        >
          <CheckCheck aria-hidden="true" />
          Mark all read
        </Button>
      </div>
      <p
        className="sul-feedback-quiet"
        role="status"
      >
        {request.busy
          ? "Saving read status…"
          : "Unread notifications " + unread.length + " items"}
      </p>
      {request.error && (
        <FormFeedback
          tone="error"
          title="Could not save read status."
          onRetry={() => mark(lastIds.current)}
          busy={disabled || request.busy}
        >
          {request.error}
        </FormFeedback>
      )}
      <div
        className="sul-feedback-notifications"
        aria-busy={request.busy}
      >
        {visible.map((entry) => (
          <Button
            type="button"
            variant="ghost"
            className="sul-feedback-notification"
            key={entry.id}
            data-read={read.has(entry.id)}
            disabled={disabled || request.busy}
            onClick={() => mark([entry.id])}
          >
            <span
              className="sul-feedback-dot"
              aria-hidden="true"
            />
            <span>
              <strong>{entry.title}</strong>
              <small>{entry.text}</small>
              <small>
                {read.has(entry.id) ? "Read" : "Unread"} · {entry.time}
              </small>
            </span>
          </Button>
        ))}
        {!visible.length && (
          <p className="sul-feedback-quiet">
            {entries.length
              ? "No unread notifications."
              : "No notifications yet."}
          </p>
        )}
      </div>
    </FeedbackExampleFrame>
  )
}
`,ti=`"use client"

import { useRef, useState } from "react"
import { Folder, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  feedbackRecords,
  useFeedbackRequest,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/empty-project-state.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type EmptyStateProject = { id: string; name: string }
export type EmptyProjectStateProps = {
  projects?: readonly EmptyStateProject[]
  onCreate?: (
    context: FeedbackRequestContext,
  ) => Promise<EmptyStateProject> | EmptyStateProject
  onNotice?: (message: string) => void
  disabled?: boolean
}
export default function EmptyProjectStateExample({
  projects,
  onCreate,
  onNotice,
  disabled = false,
}: EmptyProjectStateProps = {}) {
  const [localProjects, setLocalProjects] = useState<EmptyStateProject[]>([])
  const region = useRef<HTMLDivElement>(null)
  const records = feedbackRecords(projects ?? localProjects)
  const request = useFeedbackRequest(
    disabled,
    JSON.stringify(records.map((record) => record.id)),
  )
  const controlled = projects !== undefined
  function create() {
    let created: EmptyStateProject | undefined
    void request.run(
      async (context) => {
        created = onCreate ? await onCreate(context) : sampleData.project
        if (
          !created ||
          typeof created.id !== "string" ||
          !created.id.trim() ||
          typeof created.name !== "string" ||
          !created.name.trim()
        )
          throw new Error("Invalid project")
      },
      () => {
        if (!controlled) setLocalProjects((current) => [...current, created!])
        onNotice?.("Project created.")
        requestAnimationFrame(() => region.current?.focus())
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="A clear next action, even when nothing is there."
      description="Creating the first item replaces the empty state with a list."
    >
      <div
        className="sul-feedback-state"
        ref={region}
        tabIndex={-1}
        aria-label="Project list"
      >
        {records.length ? (
          <ul className="sul-feedback-projects">
            {records.map((project) => (
              <li key={project.id}>
                <Folder aria-hidden="true" />
                <strong>{project.name}</strong>
                {!controlled && !onCreate && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Clear sample projects"
                    disabled={disabled || request.busy}
                    onClick={() => {
                      request.cancel()
                      setLocalProjects([])
                      requestAnimationFrame(() => region.current?.focus())
                    }}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <ContentState
            state="empty"
            title="No projects yet."
            description="Start with one small idea."
            actionLabel={request.busy ? "Creating…" : "Create your first project"}
            onAction={controlled && !onCreate ? undefined : create}
            busy={disabled || request.busy}
          />
        )}
      </div>
      {request.error && (
        <FormFeedback
          tone="error"
          title="Could not create the project."
          onRetry={create}
          busy={disabled || request.busy}
        >
          {request.error}
        </FormFeedback>
      )}
      {request.busy && <p role="status">Creating the project…</p>}
    </FeedbackExampleFrame>
  )
}
`,ni=`"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import { FormFeedback } from "@/components/ui/form-feedback"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import {
  FeedbackActionError,
  feedbackDemoDelay,
  useFeedbackRequest,
  type FeedbackRequestContext,
} from "./feedback-request"
import sampleData from "@/sample-data/previews/loading-and-error.samples.json"
export { FeedbackActionError } from "./feedback-request"
export type LoadedProject = { id: string; name: string; status: string }
export type LoadingAndErrorProps = {
  onLoad?: (
    context: FeedbackRequestContext,
  ) => Promise<LoadedProject> | LoadedProject
  resourceKey?: string
  disabled?: boolean
}
export default function LoadingAndErrorExample({
  onLoad,
  resourceKey = "demo-project",
  disabled = false,
}: LoadingAndErrorProps = {}) {
  const [project, setProject] = useState<LoadedProject | null>(null)
  const request = useFeedbackRequest(disabled, resourceKey)
  const result = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setProject(null)
  }, [resourceKey])
  function load(failDemo = false) {
    let loaded: LoadedProject | undefined
    void request.run(
      async (context) => {
        if (onLoad) loaded = await onLoad(context)
        else {
          await feedbackDemoDelay(context.signal)
          if (failDemo)
            throw new FeedbackActionError("Check your connection and try again.")
          loaded = sampleData.project
        }
        if (
          !loaded ||
          typeof loaded.id !== "string" ||
          !loaded.id.trim() ||
          typeof loaded.name !== "string" ||
          typeof loaded.status !== "string"
        )
          throw new Error("Invalid project")
      },
      () => {
        setProject(loaded!)
        requestAnimationFrame(() => result.current?.focus())
      },
    )
  }
  return (
    <FeedbackExampleFrame
      title="Helpful through loading and failure."
      description="Inspect the failure state, then try again."
    >
      <div
        className="sul-feedback-state"
        ref={result}
        tabIndex={-1}
        aria-label="Project loading result"
      >
        {request.busy ? (
          <ContentState
            state="loading"
            title="Loading…"
            description="Loading projects."
          />
        ) : request.error ? (
          <ContentState
            state="error"
            title="Could not load."
            description={request.error}
            onAction={() => load()}
            busy={disabled}
          />
        ) : project ? (
          <>
            <FormFeedback
              tone="success"
              title="Projects loaded."
            >
              {project.name} · {project.status}
            </FormFeedback>
            <Button
              type="button"
              variant="outline"
              disabled={disabled}
              onClick={() => {
                request.cancel()
                setProject(null)
                requestAnimationFrame(() => result.current?.focus())
              }}
            >
              Start over
            </Button>
          </>
        ) : (
          <>
            <h4>Load projects</h4>
            <p className="sul-feedback-quiet">
              {onLoad
                ? "Loads projects from your service."
                : "Try both success and failure flows."}
            </p>
            <div className="sul-feedback-tools">
              <Button
                type="button"
                disabled={disabled}
                onClick={() => load()}
              >
                {onLoad ? "Load projects" : "Show successful loading"}
              </Button>
              {!onLoad && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={disabled}
                  onClick={() => load(true)}
                >
                  Show failure state
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </FeedbackExampleFrame>
  )
}
`,ri=`"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type FeedbackRequestContext = { signal: AbortSignal }
/** Only pass errors that are safe to show to the user through this type. */
export class FeedbackActionError extends Error {}

/** Prevent duplicate execution and ignore results received after cancellation or unmount. */
export function useFeedbackRequest(disabled = false, resourceKey = "") {
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle")
  const [error, setError] = useState("")
  const cancel = useCallback(() => {
    active.current?.abort()
    active.current = null
    if (mounted.current) {
      setStatus("idle")
      setError("")
    }
  }, [])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      active.current?.abort()
      active.current = null
    }
  }, [])
  useEffect(() => {
    cancel()
  }, [disabled, resourceKey, cancel])
  async function run(
    task: (context: FeedbackRequestContext) => Promise<void> | void,
    success?: () => void,
  ) {
    if (disabled || active.current || !mounted.current) return
    const controller = new AbortController()
    active.current = controller
    setStatus("loading")
    setError("")
    try {
      await task({ signal: controller.signal })
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setStatus("success")
      success?.()
    } catch (failure) {
      if (
        controller.signal.aborted ||
        !mounted.current ||
        active.current !== controller
      )
        return
      active.current = null
      setError(
        failure instanceof FeedbackActionError
          ? failure.message
          : "Could not process the action. Please try again shortly.",
      )
      setStatus("error")
    }
  }
  return { status, error, busy: status === "loading", run, cancel }
}

export function feedbackRecords<T extends { id: string }>(
  records: readonly T[],
): T[] {
  const seen = new Set<string>()
  return records.filter((record) => {
    if (
      !record ||
      typeof record.id !== "string" ||
      !record.id.trim() ||
      seen.has(record.id)
    )
      return false
    seen.add(record.id)
    return true
  })
}

/** Sample-only delay. Connect the signal to the real request in your application. */
export function feedbackDemoDelay(signal: AbortSignal, milliseconds = 700) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Canceled", "AbortError"))
      return
    }
    const abort = () => {
      clearTimeout(timer)
      reject(new DOMException("Canceled", "AbortError"))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort)
      resolve()
    }, milliseconds)
    signal.addEventListener("abort", abort, { once: true })
  })
}
`,M=`"use client"

/** The shared frame and feedback-example.css are required for the feedback examples. */
import { useId, type ReactNode } from "react"
import { Bell } from "lucide-react"
import "./feedback-example.css"

export function FeedbackExampleFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-feedback-example"
      aria-labelledby={id}
    >
      <header className="sul-feedback-heading">
        <span className="sul-feedback-icon">
          <Bell aria-hidden="true" />
        </span>
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="sul-feedback-content">{children}</div>
      <p className="sul-feedback-note">
        The default notification state uses screen memory. Connect service notification content and state through props and callbacks.
      </p>
    </section>
  )
}
`,N=`.sul-feedback-example {
  width: min(100%, var(--space-620));
  min-width: 0;
  margin: 0 auto;
  padding: var(--space-28);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
}

.sul-feedback-heading {
  margin-bottom: var(--space-24);
}

.sul-feedback-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--space-40);
  height: var(--space-40);
  margin-bottom: var(--space-20);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--muted);
}

.sul-feedback-icon svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-feedback-heading h3 {
  margin: 0 0 var(--space-10);
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.5;
  word-break: keep-all;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.sul-feedback-heading p,
.sul-feedback-quiet,
.sul-feedback-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.sul-feedback-content {
  display: grid;
  gap: var(--space-16);
  min-width: 0;
  justify-items: start;
}

.sul-feedback-alert-choices {
  max-width: 100%;
}

.sul-feedback-example [data-slot="toggle-group-item"],
.sul-feedback-example [data-slot="button"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-feedback-alert-reserve {
  display: grid;
  align-items: center;
  width: 100%;
  min-width: 0;
  min-height: var(--space-160);
}

.sul-feedback-inline-alert {
  position: relative;
  min-width: 0;
  padding-inline-end: var(--space-64);
  overflow-wrap: anywhere;
}

.sul-feedback-inline-alert [data-slot="alert-description"] {
  color: var(--foreground);
}

.sul-feedback-example .sul-feedback-alert-dismiss {
  position: absolute;
  top: var(--space-4);
  inset-inline-end: var(--space-4);
  min-width: var(--space-44);
  color: var(--foreground);
}

.sul-feedback-note {
  margin-top: var(--space-24);
  padding-top: var(--space-20);
  border-top: var(--theme-border-width) solid var(--border);
  font-size: var(--font-12);
}

@media (max-width: 600px) {
  .sul-feedback-example {
    padding: var(--space-20);
  }

  .sul-feedback-heading h3 {
    font-size: var(--font-20);
  }
}

.sul-feedback-inline-alert [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}

.sul-feedback-tools {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  max-width: 100%;
}
.sul-feedback-project {
  display: flex;
  align-items: flex-start;
  gap: var(--space-14);
  min-width: 0;
}
.sul-feedback-project > svg {
  flex-shrink: 0;
}
.sul-feedback-project p {
  margin-top: var(--space-8);
  color: var(--muted-foreground);
}
.sul-feedback-project strong,
.sul-feedback-project p {
  overflow-wrap: anywhere;
}
.sul-feedback-state,
.sul-feedback-notifications {
  display: grid;
  gap: var(--space-16);
  width: 100%;
  min-width: 0;
}
.sul-feedback-state:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
.sul-feedback-state h4 {
  font-size: var(--font-18);
  font-weight: 600;
  line-height: 1.6;
}
.sul-feedback-notifications .sul-feedback-notification {
  width: 100%;
  height: auto;
  padding: var(--space-16) var(--space-12);
  justify-content: flex-start;
  align-items: flex-start;
  white-space: normal;
  text-align: start;
  gap: var(--space-12);
  border: var(--theme-border-width) solid var(--border);
}
.sul-feedback-notification > span:last-child {
  display: grid;
  min-width: 0;
  gap: var(--space-6);
}
.sul-feedback-notification strong,
.sul-feedback-notification small {
  overflow-wrap: anywhere;
  line-height: 1.7;
}
.sul-feedback-notification small {
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-feedback-dot {
  flex-shrink: 0;
  width: var(--space-8);
  height: var(--space-8);
  margin-top: var(--space-9);
  border-radius: 50%;
  background: var(--primary);
}
.sul-feedback-notification[data-read="true"] .sul-feedback-dot {
  background: var(--muted-foreground);
}
.sul-feedback-projects {
  display: grid;
  gap: var(--space-12);
  list-style: none;
  margin: 0;
  padding: 0;
}
.sul-feedback-projects li {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  min-width: 0;
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius);
}
.sul-feedback-projects li > svg {
  flex-shrink: 0;
}
.sul-feedback-projects strong {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.sul-feedback-example [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
.sul-feedback-dialog {
  color: var(--foreground);
  overflow-wrap: anywhere;
  border-radius: var(--radius);
}
.sul-feedback-dialog button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  white-space: normal;
}
.sul-feedback-dialog .sul-feedback-danger {
  background: var(--destructive);
  color: var(--theme-white);
}
.sul-feedback-dialog [data-slot="alert-title"] {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}
`,ii=`"use client"

/** Copy FeedbackExampleFrame.tsx, feedback-example.css, and the JSON/schema together. */
import { useRef, useState } from "react"
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { FeedbackExampleFrame } from "./FeedbackExampleFrame"
import sampleData from "@/sample-data/previews/inline-alert.samples.json"

export type InlineAlertMessage = {
  id: string
  label: string
  title: string
  description: string
  tone: "success" | "error" | "warning" | "info"
}
export type InlineAlertViewProps = {
  messages: readonly InlineAlertMessage[]
  selectedId?: string
  onSelectedIdChange?: (id: string) => void
  visible?: boolean
  onVisibleChange?: (visible: boolean) => void
  disabled?: boolean
}

export function inlineAlertMessages(messages: readonly InlineAlertMessage[]) {
  const ids = new Set<string>()
  return messages.filter((message) => {
    if (
      !message ||
      typeof message.id !== "string" ||
      !message.id.trim() ||
      ids.has(message.id)
    )
      return false
    ids.add(message.id)
    return true
  })
}

export function InlineAlertView({
  messages,
  selectedId,
  onSelectedIdChange,
  visible,
  onVisibleChange,
  disabled = false,
}: InlineAlertViewProps) {
  const choices = inlineAlertMessages(messages)
  const [localId, setLocalId] = useState(choices[0]?.id ?? "")
  const [localVisible, setLocalVisible] = useState(false)
  const showButton = useRef<HTMLButtonElement>(null)
  const selected =
    choices.find((message) => message.id === (selectedId ?? localId)) ??
    choices[0]
  const shown = visible ?? localVisible
  function show(value: boolean) {
    if (visible === undefined) setLocalVisible(value)
    onVisibleChange?.(value)
  }
  function choose(id: string) {
    if (!id || !choices.some((message) => message.id === id)) return
    if (selectedId === undefined) setLocalId(id)
    onSelectedIdChange?.(id)
  }
  const Icon =
    selected?.tone === "success"
      ? CheckCircle2
      : selected?.tone === "error"
        ? AlertCircle
        : selected?.tone === "warning"
          ? TriangleAlert
          : Info
  return (
    <FeedbackExampleFrame
      title="The right expression for every kind of feedback."
      description="Change the notification type and test showing/dismissing it."
    >
      <ToggleGroup
        type="single"
        variant="outline"
        value={selected?.id ?? ""}
        onValueChange={choose}
        disabled={disabled}
        aria-label="Notification type"
        className="sul-feedback-alert-choices"
      >
        {choices.map((message) => (
          <ToggleGroupItem
            key={message.id}
            value={message.id}
            onClick={() => show(true)}
          >
            {message.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Button
        ref={showButton}
        type="button"
        disabled={disabled || !selected}
        onClick={() => show(true)}
      >
        Show notification
      </Button>
      <div className="sul-feedback-alert-reserve">
        {shown && selected ? (
          <Alert
            variant={selected.tone === "error" ? "destructive" : "default"}
            role={
              selected.tone === "error" || selected.tone === "warning"
                ? "alert"
                : "status"
            }
            aria-atomic="true"
            className="sul-feedback-inline-alert"
            data-tone={selected.tone}
          >
            <Icon aria-hidden="true" />
            <AlertTitle>{selected.title}</AlertTitle>
            <AlertDescription>{selected.description}</AlertDescription>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="sul-feedback-alert-dismiss"
              aria-label="Dismiss current notification"
              disabled={disabled}
              onClick={() => {
                show(false)
                showButton.current?.focus()
              }}
            >
              <X aria-hidden="true" />
            </Button>
          </Alert>
        ) : (
          <p
            className="sul-feedback-quiet"
            role={choices.length ? undefined : "status"}
          >
            {choices.length
              ? "Notifications appear here."
              : "No notifications to display."}
          </p>
        )}
      </div>
    </FeedbackExampleFrame>
  )
}

export default function InlineAlertExample(
  props: Partial<InlineAlertViewProps> = {},
) {
  return (
    <InlineAlertView
      {...props}
      messages={props.messages ?? (sampleData.messages as InlineAlertMessage[])}
    />
  )
}
`,ai={components:[`button`,`alert`,`toggle-group`],docs:[`alert`,`toggle-group`,`button`],integration:`Pass notice content through messages and optionally control selection/visibility through props and callbacks. Reflect callback values when using controlled state. The default example imports JSON and runs in memory. Your service connects real persistence, queries, and toast queues.`,summary:`Includes the notice TSX, FeedbackExampleFrame.tsx, scoped feedback-example.css, and inline-alert.samples.json/schema.json. Copy all five files to reproduce the preview.`,props:[[`messages`,`readonly InlineAlertMessage[]`,`Provide a nonempty unique id, label, title, description, and tone (success/error/warning/info). The default example imports separate JSON.`],[`selectedId / onSelectedIdChange`,`string / (id: string) => void`,`Controls the notification type. If omitted, selection is managed in component memory. An ID missing from the current list displays the first notification.`],[`visible / onVisibleChange`,`boolean / (visible: boolean) => void`,`Controls visibility. Reflect new callback values when controlled. Hidden by default.`],[`disabled`,`boolean`,`Locks type selection, showing, and dismissal. Existing notification content remains visible.`],[`Real API/notification integration`,`Application responsibilities`,`Displays supplied notifications only. It performs no storage/network requests or shared toast-queue processing.`]]},P=[`InlineAlert`,`DeleteConfirmation`,`NotificationCenter`,`EmptyProjectState`,`LoadingAndError`],F=[[`disabled`,`boolean`,`Locks controls and cancels the active request's signal. Connect signal to the real request in your application too.`],[`FeedbackActionError`,`Error`,`Only pass errors safe for users through this type. Do not reveal ordinary exception details.`]];function I(e){if(e===0)return{...ai,source:`src/components/examples/InlineAlertExample.tsx`};let t=[{components:[`button`,`alert-dialog`,`form-feedback`],docs:[`alert-dialog`,`button`,`alert`],integration:`Pass project, optional deleted/onDeletedChange, and onDelete(project, {signal}). Update deletion state and close only after success; keep the dialog on failure. While pending, block duplicate execution, cancellation, and Escape. A real deletion handler offers no restore without onRestore. Your application owns server authorization, deletion, and restoration.`,props:[[`project / deleted / onDeletedChange`,`DeleteProject / boolean / function`,`Provide target id, name, description, and deletion state. Reflect change callbacks when supplying controlled state.`],[`onDelete / onRestore`,`(project, {signal}) => Promise<void> | void`,`Resolve on success and throw on failure. Restore is enabled only with a real restore callback.`],[`onNotice`,`(message: string) => void`,`Connect deletion and restoration completion notices.`],...F]},{components:[`button`,`form-feedback`],docs:[`button`,`alert`],integration:`Provide notifications with unique IDs. readIds/onReadIdsChange and unreadOnly/onUnreadOnlyChange are optional controlled contracts; update controlled values in callbacks. Request read state only after onMarkRead(ids, {signal}) succeeds; failures support retry. Defaults use memory without real persistence.`,props:[[`notifications`,`readonly FeedbackNotification[]`,`Provide id, title, text, and time. Empty and duplicate IDs are excluded; the first occurrence is kept.`],[`readIds / onReadIdsChange`,`readonly string[] / function`,`Counts only IDs present in the current list. Supply the new read-ID list after success.`],[`unreadOnly / onUnreadOnlyChange`,`boolean / function`,`Controls the unread-notification filter.`],[`onMarkRead`,`(ids, {signal}) => Promise<void> | void`,`Connect read-status persistence. Duplicate execution is blocked while pending; failure preserves state.`],...F]},{components:[`button`,`content-state`,`form-feedback`],docs:[`empty`,`button`,`alert`],integration:`Return the created project's id and name from onCreate({signal}). When projects is controlled, add the result to that list. The create button is hidden for a controlled list without a creation callback. The demo-clear button is hidden when a real creation handler is connected. Default behavior uses memory only.`,props:[[`projects`,`readonly EmptyStateProject[]`,`If omitted, the example list is managed in memory. If supplied, your application controls the list.`],[`onCreate`,`({signal}) => Promise<EmptyStateProject> | EmptyStateProject`,`Returns the creation result. Empty id/name values are not treated as success.`],[`onNotice`,`(message: string) => void`,`Connect creation-complete guidance.`],...F]},{components:[`button`,`content-state`,`form-feedback`,`skeleton`],docs:[`skeleton`,`alert`,`button`],integration:`Return projects with id, name, and status from onLoad({signal}). Retry calls the same handler. Changing resourceKey resets the previous request and displayed result. Default success/failure controls are in-memory demos; failure-demo controls are hidden when a real handler is supplied.`,props:[[`onLoad`,`({signal}) => Promise<LoadedProject> | LoadedProject`,`Return a successful result or throw on failure. Ordinary exceptions use a safe error message.`],[`resourceKey`,`string`,`Change this value when the query target changes. Previous requests are canceled and late results ignored.`],...F]}][e-1];if(!t)throw Error(`Unknown feedback guide: `+e);return{...t,summary:P[e]+`Keep Example.tsx, feedback-request.ts, FeedbackExampleFrame.tsx, feedback-example.css, and the selected sample JSON and schema together. All six files share the preview's source.`,source:`src/components/examples/`+P[e]+`Example.tsx`}}var oi=`"use client"

/** This TSX with navigation-shared.tsx, NavigationExampleFrame.tsx, navigation-example.css,
 * sidebar-navigation.samples.jsonuse them together. The shared frame and styles are required.
 */
import { useId, useState } from "react"
import { PanelLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  NavigationContent,
  NavigationItemButton,
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationItem,
  type NavigationSelectionProps,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/sidebar-navigation.samples.json"

export type SidebarNavigationViewProps = NavigationStateProps &
  NavigationSelectionProps & {
    items: readonly NavigationItem[]
    collapsed?: boolean
    onCollapsedChange?: (collapsed: boolean) => void
  }
export function SidebarNavigationView({
  items,
  selectedId,
  onSelectedIdChange,
  onNavigate,
  renderContent,
  collapsed,
  onCollapsedChange,
  ...state
}: SidebarNavigationViewProps) {
  const id = useId(),
    list = uniqueNavigationItems(items),
    [active, choose] = useNavigationSelection(
      list,
      selectedId,
      onSelectedIdChange,
    ),
    [localCollapsed, setLocalCollapsed] = useState(false)
  const folded = collapsed ?? localCollapsed,
    unavailable = state.disabled || state.loading || !!state.error
  function toggle() {
    if (unavailable) return
    if (collapsed === undefined) setLocalCollapsed(!folded)
    onCollapsedChange?.(!folded)
  }
  return (
    <NavigationExampleFrame
      {...state}
      title="The starting point for every task."
      description="Try collapsing the sidebar or selecting a menu item."
    >
      <div
        className="navigation-sidebar"
        data-collapsed={folded}
      >
        <aside>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={folded ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!folded}
            aria-controls={id}
            disabled={unavailable}
            onClick={toggle}
          >
            <PanelLeft aria-hidden="true" />
          </Button>
          <nav
            id={id}
            aria-label="Workspace menu"
          >
            {list.map((item) => (
              <NavigationItemButton
                key={item.id}
                item={item}
                selected={active === item.id}
                disabled={unavailable}
                collapsed={folded}
                onChoose={choose}
                onNavigate={onNavigate}
              />
            ))}
          </nav>
        </aside>
        <NavigationContent
          item={list.find((item) => item.id === active)}
          renderContent={renderContent}
        />
      </div>
    </NavigationExampleFrame>
  )
}
export default function Example({
  items = sampleData.items,
  ...props
}: Omit<SidebarNavigationViewProps, "items"> & {
  items?: readonly NavigationItem[]
} = {}) {
  return (
    <SidebarNavigationView
      {...props}
      items={items}
    />
  )
}
`,si=`"use client"

/** Selected TSX, navigation-shared.tsx, shared NavigationExampleFrame.tsx,
 * navigation-example.css, header-navigation.samples.jsonuse them together.
 */
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  NavigationContent,
  NavigationItemButton,
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationItem,
  type NavigationSelectionProps,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/header-navigation.samples.json"

export type NavigationWorkspace = { id: string; label: string }
export type HeaderNavigationViewProps = NavigationStateProps &
  NavigationSelectionProps & {
    items: readonly NavigationItem[]
    workspaces: readonly NavigationWorkspace[]
    workspaceId?: string
    onWorkspaceChange?: (id: string) => void
  }
export function HeaderNavigationView({
  items,
  workspaces,
  selectedId,
  onSelectedIdChange,
  onNavigate,
  renderContent,
  workspaceId,
  onWorkspaceChange,
  ...state
}: HeaderNavigationViewProps) {
  const list = uniqueNavigationItems(items),
    spaces = uniqueNavigationItems(workspaces),
    [active, choose] = useNavigationSelection(
      list,
      selectedId,
      onSelectedIdChange,
    ),
    [space, chooseSpace] = useNavigationSelection(
      spaces,
      workspaceId,
      onWorkspaceChange,
    )
  const unavailable = state.disabled || state.loading || !!state.error
  return (
    <NavigationExampleFrame
      {...state}
      title="A lightweight, clear top menu."
      description="Try switching menus and workspaces."
    >
      <div className="navigation-header-shell">
        <header>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                aria-label="Select workspace"
                disabled={unavailable || !spaces.length}
              >
                {spaces.find((item) => item.id === space)?.label ??
                  "No workspace"}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="sul-navigation-popup"
              align="start"
              collisionPadding={16}
            >
              <DropdownMenuLabel>Switch workspace</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={space}
                onValueChange={(id) => {
                  if (!unavailable) chooseSpace(id)
                }}
              >
                {spaces.map((item) => (
                  <DropdownMenuRadioItem
                    key={item.id}
                    value={item.id}
                    disabled={unavailable}
                  >
                    {item.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <nav aria-label="Top menu">
          {list.map((item) => (
            <NavigationItemButton
              key={item.id}
              item={item}
              selected={active === item.id}
              disabled={unavailable}
              onChoose={choose}
              onNavigate={onNavigate}
            />
          ))}
        </nav>
        <div className="navigation-workspace-label">
          {spaces.find((item) => item.id === space)?.label}
        </div>
        <NavigationContent
          item={list.find((item) => item.id === active)}
          renderContent={renderContent}
        />
      </div>
    </NavigationExampleFrame>
  )
}
export default function Example({
  items = sampleData.items,
  workspaces = sampleData.workspaces,
  ...props
}: Omit<HeaderNavigationViewProps, "items" | "workspaces"> & {
  items?: readonly NavigationItem[]
  workspaces?: readonly NavigationWorkspace[]
} = {}) {
  return (
    <HeaderNavigationView
      {...props}
      items={items}
      workspaces={workspaces}
    />
  )
}
`,ci=`"use client"

/** This TSX with navigation-shared.tsx, shared NavigationExampleFrame.tsx,
 * navigation-example.css, project-tabs.samples.jsonuse them together.
 */
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/project-tabs.samples.json"

export type NavigationTab = {
  id: string
  label: string
  title: string
  description?: string
  metric?: { label: string; value: string }
  entries?: readonly { id: string; label: string; meta?: string }[]
}
export type ProjectTabsViewProps = NavigationStateProps & {
  tabs: readonly NavigationTab[]
  value?: string
  onValueChange?: (value: string) => void
}
export function ProjectTabsView({
  tabs,
  value,
  onValueChange,
  ...state
}: ProjectTabsViewProps) {
  const list = uniqueNavigationItems(tabs),
    [active, choose] = useNavigationSelection(list, value, onValueChange),
    unavailable = state.disabled || state.loading || !!state.error
  return (
    <NavigationExampleFrame
      {...state}
      title="One context, different information."
      description="Choose tabs by click or arrow keys."
    >
      {list.length ? (
        <Tabs
          value={active}
          onValueChange={(id) => {
            if (!unavailable) choose(id)
          }}
        >
          <div className="navigation-tabs-scroll">
            <TabsList aria-label="Project information">
              {list.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  disabled={unavailable}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {list.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
            >
              <div className="navigation-tab-panel">
                <h4>{tab.title}</h4>
                {tab.description && <p>{tab.description}</p>}
                {tab.metric && (
                  <div className="navigation-inline-stat">
                    <span>{tab.metric.label}</span>
                    <strong>{tab.metric.value}</strong>
                  </div>
                )}
                {tab.entries && (
                  <ul className="navigation-records">
                    {uniqueNavigationItems(tab.entries).map((entry) => (
                      <li key={entry.id}>
                        <span>{entry.label}</span>
                        {entry.meta && <small>{entry.meta}</small>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <p
          role="status"
          className="navigation-empty"
        >
          No tabs to display.
        </p>
      )}
    </NavigationExampleFrame>
  )
}
export default function Example({
  tabs = sampleData.tabs,
  ...props
}: Omit<ProjectTabsViewProps, "tabs"> & {
  tabs?: readonly NavigationTab[]
} = {}) {
  return (
    <ProjectTabsView
      {...props}
      tabs={tabs}
    />
  )
}
`,li=`"use client"

/** Selected TSX with navigation-shared.tsx, NavigationExampleFrame.tsx,
 * navigation-example.css, command-search.samples.jsonuse them together.
 * Only reports command selection. Your application owns execution, permissions, and confirmation.
 */
import { useEffect, useState } from "react"
import { useCommandState } from "cmdk"
import { ArrowRight, Check, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/command-search.samples.json"

function NavigationCommandEmpty() {
  const empty = useCommandState((state) => state.filtered.count === 0)
  return empty ? (
    <div
      role="option"
      aria-selected={false}
      aria-disabled="true"
    >
      <CommandEmpty>No matching commands.</CommandEmpty>
    </div>
  ) : null
}
export type NavigationCommand = {
  id: string
  label: string
  keywords?: string[]
  disabled?: boolean
}
export type CommandSearchViewProps = NavigationStateProps & {
  commands: readonly NavigationCommand[]
  selectedId?: string
  onSelectCommand?: (command: NavigationCommand) => void
}
export function CommandSearchView({
  commands,
  selectedId,
  onSelectCommand,
  ...state
}: CommandSearchViewProps) {
  const list = uniqueNavigationItems(commands),
    [picked, choose] = useNavigationSelection(
      list,
      selectedId,
      undefined,
      false,
    ),
    [open, setOpen] = useState(false),
    [query, setQuery] = useState("")
  const unavailable = state.disabled || state.loading || !!state.error
  useEffect(() => {
    if (unavailable) setOpen(false)
  }, [unavailable])
  function select(id: string) {
    const item = list.find((item) => item.id === id)
    if (!item || item.disabled || unavailable) return
    choose(id)
    setOpen(false)
    onSelectCommand?.(item)
    state.onNotice?.(item.label + " Command selected.")
  }
  return (
    <NavigationExampleFrame
      {...state}
      title="Straight to the action you need."
      description="Search for a command and choose it with arrow keys and Enter."
    >
      <Dialog
        open={open}
        onOpenChange={(value) => {
          if (value && unavailable) return
          if (value) setQuery("")
          setOpen(value)
        }}
      >
        <DialogTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="navigation-command-trigger"
            disabled={unavailable}
          >
            <Search aria-hidden="true" />
            Open command search
          </Button>
        </DialogTrigger>
        <DialogContent className="sul-navigation-command-dialog">
          <DialogHeader className="sr-only">
            <DialogTitle>What would you like to do?</DialogTitle>
            <DialogDescription>
              Enter a command or choose from the list. Your connected service performs the actual operation.
            </DialogDescription>
          </DialogHeader>
          <Command label="Command query">
            <CommandInput
              aria-label="Command query"
              placeholder="Projects, invitations, settings…"
              value={query}
              onValueChange={setQuery}
            />
            <CommandList>
              <NavigationCommandEmpty />
              <CommandGroup heading="Task">
                {list.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={item.id}
                    keywords={[item.label, ...(item.keywords ?? [])]}
                    disabled={item.disabled}
                    onSelect={select}
                  >
                    <Search aria-hidden="true" />
                    <span>{item.label}</span>
                    <ArrowRight aria-hidden="true" />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
      {picked && (
        <div
          className="navigation-command-result"
          role="status"
        >
          <Check aria-hidden="true" />
          <span>
            Selected command
            <strong>{list.find((item) => item.id === picked)?.label}</strong>
          </span>
        </div>
      )}
    </NavigationExampleFrame>
  )
}
export default function Example({
  commands = sampleData.commands,
  ...props
}: Omit<CommandSearchViewProps, "commands"> & {
  commands?: readonly NavigationCommand[]
} = {}) {
  return (
    <CommandSearchView
      {...props}
      commands={commands}
    />
  )
}
`,ui=`"use client"

/** Selected TSX, navigation-shared.tsx, NavigationExampleFrame.tsx,
 * navigation-example.css, page-navigation.samples.jsonuse them together.
 * A client-side pagination example over the full list, without server pagination.
 */
import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, ChevronRight, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavigationExampleFrame } from "./NavigationExampleFrame"
import {
  uniqueNavigationItems,
  useNavigationSelection,
  type NavigationStateProps,
} from "./navigation-shared"
import sampleData from "@/sample-data/previews/page-navigation.samples.json"

export type NavigationFolder = { id: string; label: string; parentId?: string }
export type NavigationFile = { id: string; label: string; folderId: string }
export type PageNavigationViewProps = NavigationStateProps & {
  folders: readonly NavigationFolder[]
  items: readonly NavigationFile[]
  folderId?: string
  onFolderChange?: (id: string) => void
  page?: number
  onPageChange?: (page: number) => void
  pageSize?: number
}
export function navigationFolderPath(
  folders: readonly NavigationFolder[],
  folderId: string,
) {
  const result: NavigationFolder[] = [],
    seen = new Set<string>()
  let item = folders.find((item) => item.id === folderId)
  while (item && !seen.has(item.id)) {
    seen.add(item.id)
    result.unshift(item)
    item = folders.find((candidate) => candidate.id === item?.parentId)
  }
  return result
}
export function navigationFolderFiles(
  folders: readonly NavigationFolder[],
  items: readonly NavigationFile[],
  folderId: string,
) {
  if (!folders.some((item) => item.id === folderId)) return []
  const ids = new Set([folderId])
  let changed = true
  while (changed) {
    changed = false
    for (const folder of folders)
      if (folder.parentId && ids.has(folder.parentId) && !ids.has(folder.id)) {
        ids.add(folder.id)
        changed = true
      }
  }
  return uniqueNavigationItems(items).filter((item) => ids.has(item.folderId))
}
export function navigationPageNumbers(
  page: number,
  total: number,
): (number | string)[] {
  const pages = [
    ...new Set(
      [1, total, page - 1, page, page + 1].filter(
        (value) => value >= 1 && value <= total,
      ),
    ),
  ].sort((a, b) => a - b)
  return pages.flatMap((value, index) =>
    index && value - pages[index - 1] > 1 ? ["gap-" + value, value] : [value],
  )
}
export function PageNavigationView({
  folders,
  items,
  folderId,
  onFolderChange,
  page,
  onPageChange,
  pageSize = 3,
  ...state
}: PageNavigationViewProps) {
  const list = uniqueNavigationItems(folders),
    [folder, chooseFolder] = useNavigationSelection(
      list,
      folderId,
      onFolderChange,
    ),
    [localPage, setLocalPage] = useState(1)
  const filtered = navigationFolderFiles(list, items, folder),
    size =
      Number.isFinite(pageSize) && pageSize >= 1
        ? Math.min(100, Math.trunc(pageSize))
        : 3,
    total = Math.max(1, Math.ceil(filtered.length / size))
  const candidate = page ?? localPage,
    current = Math.max(
      1,
      Math.min(total, Number.isFinite(candidate) ? Math.trunc(candidate) : 1),
    ),
    shown = filtered.slice((current - 1) * size, current * size),
    unavailable = state.disabled || state.loading || !!state.error
  useEffect(() => {
    if (page === undefined)
      setLocalPage((previous) => Math.max(1, Math.min(total, previous)))
  }, [total, page])
  function choosePage(value: number) {
    if (unavailable) return
    if (page === undefined) setLocalPage(value)
    onPageChange?.(value)
  }
  function changeFolder(id: string) {
    if (unavailable) return
    chooseFolder(id)
    choosePage(1)
  }
  return (
    <NavigationExampleFrame
      {...state}
      title="Stay oriented, even with lots of information."
      description="Explore the data by changing paths and pages."
    >
      <nav
        aria-label="Current route"
        className="navigation-breadcrumb"
      >
        <ol>
          {navigationFolderPath(list, folder).map((item, index, path) => (
            <li key={item.id}>
              {index > 0 && <ChevronRight aria-hidden="true" />}
              <Button
                type="button"
                variant="ghost"
                disabled={unavailable}
                aria-current={index === path.length - 1 ? "page" : undefined}
                onClick={() => changeFolder(item.id)}
              >
                {item.label}
              </Button>
            </li>
          ))}
        </ol>
      </nav>
      <nav
        aria-label="Resources folder"
        className="navigation-folder-options"
      >
        {list.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant={folder === item.id ? "secondary" : "ghost"}
            aria-pressed={folder === item.id}
            disabled={unavailable}
            onClick={() => changeFolder(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </nav>
      <ul className="navigation-records">
        {shown.map((item) => (
          <li key={item.id}>
            <Folder aria-hidden="true" />
            <span>{item.label}</span>
            <small>
              {list.find((folder) => folder.id === item.folderId)?.label}
            </small>
          </li>
        ))}
      </ul>
      {!shown.length && (
        <p
          role="status"
          className="navigation-empty"
        >
          No data is available at this route.
        </p>
      )}
      <p
        className="navigation-page-status"
        role="status"
      >
        Total {filtered.length} items · {current} / {total} Page
      </p>
      <nav
        className="navigation-pagination"
        aria-label="Data page"
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Previous data page"
          disabled={unavailable || current === 1}
          onClick={() => choosePage(current - 1)}
        >
          <ArrowLeft aria-hidden="true" />
        </Button>
        {navigationPageNumbers(current, total).map((value) =>
          typeof value === "string" ? (
            <span
              key={value}
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <Button
              key={value}
              type="button"
              variant={current === value ? "default" : "ghost"}
              size="icon"
              aria-current={current === value ? "page" : undefined}
              aria-label={"Resources " + value + "Page"}
              disabled={unavailable || !filtered.length}
              onClick={() => choosePage(value)}
            >
              {value}
            </Button>
          ),
        )}
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Next data page"
          disabled={unavailable || current === total}
          onClick={() => choosePage(current + 1)}
        >
          <ArrowRight aria-hidden="true" />
        </Button>
      </nav>
    </NavigationExampleFrame>
  )
}
export default function Example({
  folders = sampleData.folders,
  items = sampleData.items,
  ...props
}: Omit<PageNavigationViewProps, "folders" | "items"> & {
  folders?: readonly NavigationFolder[]
  items?: readonly NavigationFile[]
} = {}) {
  return (
    <PageNavigationView
      {...props}
      folders={folders}
      items={items}
    />
  )
}
`,di=`"use client"

import { useEffect, useState, type MouseEvent, type ReactNode } from "react"
import { Folder, LayoutDashboard, Settings2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export type NavigationItem = {
  id: string
  label: string
  icon?: string
  description?: string
  value?: string
  metricLabel?: string
  href?: string
}
export type NavigationStateProps = {
  disabled?: boolean
  loading?: boolean
  error?: string
  onRetry?: () => void
  onNotice?: (message: string) => void
}
export type NavigationSelectionProps = {
  selectedId?: string
  onSelectedIdChange?: (id: string) => void
  onNavigate?: (item: NavigationItem, event: MouseEvent<HTMLElement>) => void
  renderContent?: (item: NavigationItem) => ReactNode
}
/** IDs must be stable and unique. Blank IDs are omitted; the first duplicate wins. */
export function uniqueNavigationItems<T extends { id: string }>(
  items: readonly T[],
): T[] {
  const seen = new Set<string>()
  return items.filter((item) => {
    if (!item.id || seen.has(item.id)) return false
    seen.add(item.id)
    return true
  })
}
/** Controlled values follow the host. Removing a locally selected item discards that draft. */
export function useNavigationSelection<T extends { id: string }>(
  items: readonly T[],
  value?: string,
  onChange?: (id: string) => void,
  selectFirst = true,
) {
  const fallback = selectFirst ? (items[0]?.id ?? "") : ""
  const [local, setLocal] = useState(fallback)
  const signature = JSON.stringify(items.map((item) => item.id)),
    candidate = value ?? local
  const selected = items.some((item) => item.id === candidate)
    ? candidate
    : fallback
  useEffect(() => {
    if (value === undefined)
      setLocal((previous) =>
        JSON.parse(signature).includes(previous) ? previous : fallback,
      )
  }, [signature, value, fallback])
  function choose(id: string) {
    if (!items.some((item) => item.id === id)) return
    if (value === undefined) setLocal(id)
    onChange?.(id)
  }
  return [selected, choose] as const
}
export function NavigationIcon({ name }: { name?: string }) {
  const Icon =
    (
      {
        dashboard: LayoutDashboard,
        projects: Folder,
        team: Users,
        settings: Settings2,
      } as Record<string, typeof Folder>
    )[name ?? ""] ?? Folder
  return <Icon aria-hidden="true" />
}
export function NavigationItemButton({
  item,
  selected,
  disabled,
  collapsed = false,
  onChoose,
  onNavigate,
}: {
  item: NavigationItem
  selected: boolean
  disabled?: boolean
  collapsed?: boolean
  onChoose: (id: string) => void
  onNavigate?: NavigationSelectionProps["onNavigate"]
}) {
  function click(event: MouseEvent<HTMLElement>) {
    if (
      disabled ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    onNavigate?.(item, event)
    onChoose(item.id)
  }
  const content = (
    <>
      <NavigationIcon name={item.icon} />
      {!collapsed && <span>{item.label}</span>}
    </>
  )
  return item.href && !disabled ? (
    <Button
      asChild
      variant={selected ? "secondary" : "ghost"}
    >
      <a
        href={item.href}
        aria-label={item.label}
        aria-current={selected ? "page" : undefined}
        onClick={click}
      >
        {content}
      </a>
    </Button>
  ) : (
    <Button
      type="button"
      variant={selected ? "secondary" : "ghost"}
      aria-label={item.label}
      aria-current={selected ? "page" : undefined}
      disabled={disabled}
      onClick={click}
    >
      {content}
    </Button>
  )
}
export function NavigationContent({
  item,
  renderContent,
}: {
  item?: NavigationItem
  renderContent?: NavigationSelectionProps["renderContent"]
}) {
  if (!item)
    return (
      <p
        role="status"
        className="navigation-empty"
      >
        No menus to display.
      </p>
    )
  return (
    <div className="navigation-page">
      {renderContent ? (
        renderContent(item)
      ) : (
        <>
          <NavigationIcon name={item.icon} />
          <h4>{item.label}</h4>
          {item.description && <p>{item.description}</p>}
          {item.value !== undefined && (
            <div className="navigation-metric">
              <strong>{item.value}</strong>
              <span>{item.metricLabel}</span>
            </div>
          )}
        </>
      )}
    </div>
  )
}
`,ea=`"use client"

/** The shared frame and navigation-example.css are required for the selected example. */
import { useId, type ReactNode } from "react"
import { FormFeedback } from "@/components/ui/form-feedback"
import type { NavigationStateProps } from "./navigation-shared"
import "./navigation-example.css"

export function NavigationExampleFrame({
  title,
  description,
  children,
  disabled,
  loading,
  error,
  onRetry,
}: NavigationStateProps & {
  title: string
  description: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      className="sul-navigation-example"
      aria-labelledby={id}
      aria-busy={loading || undefined}
    >
      <header className="navigation-heading">
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </header>
      {(loading || error) && (
        <div className="navigation-feedback">
          <FormFeedback
            tone={loading ? "info" : "error"}
            title={loading ? "Loading navigation data." : error}
            onRetry={!loading && !disabled ? onRetry : undefined}
          />
        </div>
      )}
      {children}
      <p className="navigation-note">
        The default example retains selection only in screen memory. Connect real routes and data in your application.
      </p>
    </section>
  )
}
`,ta=`.sul-navigation-example {
  width: 100%;
  max-width: var(--space-760);
  min-width: 0;
  margin-inline: auto;
  padding: var(--space-24) var(--space-16);
  color: var(--foreground);
  overflow-wrap: anywhere;
}

.sul-navigation-example .navigation-heading {
  margin-bottom: var(--space-24);
}

.sul-navigation-example .navigation-heading h3,
.sul-navigation-example h4 {
  margin: 0 0 var(--space-12);
  font-size: var(--font-18);
  font-weight: 600;
  line-height: 1.5;
}

.sul-navigation-example .navigation-heading p,
.sul-navigation-example .navigation-page p,
.sul-navigation-example .navigation-tab-panel p,
.sul-navigation-example .navigation-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.7;
}

.sul-navigation-example .navigation-note {
  margin-top: var(--space-24);
}

.sul-navigation-example .navigation-feedback {
  margin-bottom: var(--space-20);
}

.sul-navigation-example [data-slot="button"] {
  max-width: 100%;
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-navigation-example .navigation-sidebar {
  display: grid;
  grid-template-columns: minmax(var(--space-104), var(--space-150)) minmax(
      0,
      1fr
    );
  gap: var(--space-16);
  padding: var(--space-12);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
}

.sul-navigation-example .navigation-sidebar[data-collapsed="true"] {
  grid-template-columns: var(--space-44) minmax(0, 1fr);
}

.sul-navigation-example .navigation-sidebar aside {
  min-width: 0;
}

.sul-navigation-example .navigation-sidebar nav {
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-12);
}

.sul-navigation-example .navigation-sidebar nav [data-slot="button"] {
  justify-content: flex-start;
  width: 100%;
  padding: var(--space-10);
}

.sul-navigation-example .navigation-page {
  min-width: 0;
  padding: var(--space-12);
}

.sul-navigation-example .navigation-page > svg {
  width: var(--space-24);
  height: var(--space-24);
  margin-bottom: var(--space-12);
}

.sul-navigation-example .navigation-metric {
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-24);
}

.sul-navigation-example .navigation-metric strong {
  font-size: var(--font-28);
  font-variant-numeric: tabular-nums;
}

.sul-navigation-example .navigation-metric span {
  color: var(--muted-foreground);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-header-shell {
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
}

.sul-navigation-example .navigation-header-shell > header {
  padding: var(--space-16);
  border-bottom: var(--theme-border-width) solid var(--border);
}

.sul-navigation-example .navigation-header-shell > nav,
.sul-navigation-example .navigation-folder-options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  padding: var(--space-12);
}

.sul-navigation-example .navigation-header-shell .navigation-page {
  padding: var(--space-16);
}

.sul-navigation-example .navigation-workspace-label {
  padding: var(--space-12) var(--space-16) 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-tabs-scroll {
  max-width: 100%;
  overflow-x: auto;
}

.sul-navigation-example [role="tablist"] {
  height: auto;
  min-height: var(--space-48);
}

.sul-navigation-example [role="tab"] {
  min-height: var(--space-44);
  padding: var(--space-10) var(--space-16);
}

.sul-navigation-example .navigation-tab-panel {
  min-width: 0;
  padding: var(--space-20) var(--space-4);
}

.sul-navigation-example .navigation-inline-stat {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-12);
  margin-top: var(--space-24);
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-records {
  display: grid;
  gap: var(--space-12);
  margin: var(--space-16) 0;
  padding: 0;
  list-style: none;
}

.sul-navigation-example .navigation-records li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
  min-width: 0;
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-records li > svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-navigation-example .navigation-records li > span {
  flex: 1 1 var(--space-120);
  min-width: 0;
}

.sul-navigation-example .navigation-records small {
  color: var(--muted-foreground);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-command-trigger {
  width: 100%;
  justify-content: flex-start;
}

.sul-navigation-example .navigation-command-result {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  margin-top: var(--space-20);
  padding: var(--space-16);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  font-size: var(--font-14);
}

.sul-navigation-example .navigation-command-result svg {
  width: var(--space-20);
  height: var(--space-20);
  flex-shrink: 0;
}

.sul-navigation-example .navigation-command-result strong {
  display: block;
  margin-top: var(--space-8);
}

.sul-navigation-example .navigation-breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.sul-navigation-example .navigation-breadcrumb li {
  display: flex;
  align-items: center;
  min-width: 0;
}

.sul-navigation-example .navigation-breadcrumb svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-navigation-example .navigation-page-status,
.sul-navigation-example .navigation-empty {
  margin: var(--space-20) 0;
  font-size: var(--font-14);
  line-height: 1.7;
}

.sul-navigation-example .navigation-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
}

.sul-navigation-popup {
  max-width: calc(100vw - var(--space-32));
}

.sul-navigation-popup [role="menuitemradio"] {
  min-height: var(--space-44);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-navigation-command-dialog {
  max-width: min(var(--space-560), calc(100vw - var(--space-32)));
  padding: 0;
  overflow: hidden;
}

.sul-navigation-command-dialog [data-slot="command-input-wrapper"] {
  padding-right: var(--space-56);
}

.sul-navigation-command-dialog [cmdk-input] {
  min-width: 0;
  height: calc(var(--theme-control-height) * 56 / 36);
}

.sul-navigation-command-dialog [cmdk-item] {
  min-height: var(--space-44);
  padding: var(--space-12);
  white-space: normal;
  overflow-wrap: anywhere;
}

@media (max-width: 420px) {
  .sul-navigation-example .navigation-sidebar[data-collapsed="false"] {
    grid-template-columns: minmax(0, 1fr);
  }

  .sul-navigation-example .navigation-sidebar[data-collapsed="false"] nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
`,L=[`SidebarNavigation`,`HeaderNavigation`,`ProjectTabs`,`CommandSearch`,`PageNavigation`],na=[[`loading / error / onRetry`,`boolean / string / function`,`Displays loading, user-safe errors, and retry. Your application performs the actual query.`],[`disabled`,`boolean`,`Locks menu, tab, search, and pagination controls.`]],R=[[`selectedId / onSelectedIdChange`,`string / function`,`Controls the current menu. If omitted, selection stays in screen memory.`],[`onNavigate / item.href`,`Function / string`,`Menus change selection by default. href is a real link. A router callback may call event.preventDefault(); synchronize the external route with selectedId.`],[`renderContent`,`(item) => ReactNode`,`Replaces the selected menu's content.`]];function z(e){let t=[[[`items`,`readonly NavigationItem[]`,`Provide unique, stable id and label, plus optional icon/description/value/metricLabel/href.`],...R,[`collapsed / onCollapsedChange`,`boolean / function`,`Controls sidebar collapsing. Menu names remain available when only icons are visible.`]],[[`items / workspaces`,`Readonly array`,`Provide unique IDs and labels for menus and workspaces.`],...R,[`workspaceId / onWorkspaceChange`,`string / function`,`Connect workspace selection. Your application owns data queries and authorization for other workspaces.`]],[[`tabs`,`readonly NavigationTab[]`,`Provide id, label, title, and optional descriptions, metrics, and lists.`],[`value / onValueChange`,`string / function`,`Controls tabs using shared Tabs arrow-key, Home/End, and focus behavior.`]],[[`commands`,`readonly NavigationCommand[]`,`Provide stable id and label, plus optional search keywords and disabled.`],[`selectedId / onSelectCommand`,`string / (command) => void`,`Reports command selection. Your application owns execution, error display, permissions, and confirmation. Search uses label/keywords; focus returns after Escape, an outside click, or selection.`]],[[`folders / items`,`Readonly array`,`Provide folders with id, label, and parentId and resources with id, label, and folderId. Filtering includes descendant-folder resources.`],[`folderId / onFolderChange`,`string / function`,`Controls the folder. Changing folders requests page 1.`],[`page / onPageChange / pageSize`,`number / function / number`,`Paginates all supplied data in the browser. Default page size is 3, maximum 100; this is not a server-pagination contract. Reflect both change callbacks in controlled mode.`]]][e];if(!t)throw Error(`Unknown navigation guide: `+e);return{source:`src/components/examples/`+L[e]+`Example.tsx`,components:[`button`,`form-feedback`,...[[],[`dropdown-menu`],[`tabs`],[`command`,`dialog`],[]][e]],summary:`Use the selected navigation TSX with navigation-shared.tsx, NavigationExampleFrame.tsx, navigation-example.css, and its JSON/schema. The preview and supplied code share the same source.`,integration:`Pass data through props and example-specific JSON. No fixed API, router, or real workspace storage is required. Default selection is an in-memory demo; connect routes, browser history, authorization, and data queries in your application. Synchronize real links/router state with the selected value. The sidebar example demonstrates collapsing menus; the installable sidebar-layout block can provide a full app layout.`,props:[...t,...na]}}var ra=`"use client"

/** ButtonExampleFrame.tsxwith button-example.css.
 * Uses no fixed API or storage. Connect real actions through onAction.
 * Before integration, loading/completion are simulated in memory.
 */
import { useEffect, useRef, useState } from "react"
import { Folder, Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormFeedback } from "@/components/ui/form-feedback"
import { ButtonExampleFrame } from "./ButtonExampleFrame"

export type ButtonStyle =
  "default" | "secondary" | "outline" | "ghost" | "link" | "destructive"
export type ButtonAction = { kind: "primary" | "context" }
export type ButtonRequestContext = { signal: AbortSignal }
export type ButtonViewProps = {
  variant: ButtonStyle
  size?: "sm" | "default" | "lg"
  label?: string
  disabled?: boolean
  radius?: number
  onAction?: (
    action: ButtonAction,
    context: ButtonRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
}
/** Only explicitly user-safe errors are displayed; other exceptions stay generic. */
export class ButtonActionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ButtonActionError"
  }
}
function previewAction(signal: AbortSignal, delay: number) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"))
      return
    }
    const finish = () => {
      signal.removeEventListener("abort", cancel)
      resolve()
    }
    const timer = setTimeout(finish, delay)
    function cancel() {
      clearTimeout(timer)
      signal.removeEventListener("abort", cancel)
      reject(new DOMException("Aborted", "AbortError"))
    }
    signal.addEventListener("abort", cancel, { once: true })
  })
}
export function ButtonView({
  variant,
  size = "default",
  label = "Create project",
  disabled = false,
  radius,
  onAction,
  onNotice,
}: ButtonViewProps) {
  const [pending, setPending] = useState<ButtonAction["kind"] | null>(null)
  const [result, setResult] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const mounted = useRef(false),
    controller = useRef<AbortController | null>(null),
    lastAction = useRef<ButtonAction>({ kind: "primary" })
  const unavailable = disabled || pending !== null
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
      controller.current = null
    }
  }, [])
  useEffect(() => {
    if (disabled) {
      controller.current?.abort()
      controller.current = null
      setPending(null)
      setResult(null)
    }
  }, [disabled])
  async function run(action: ButtonAction) {
    if (disabled || controller.current || !mounted.current) return
    const request = new AbortController()
    controller.current = request
    lastAction.current = action
    setPending(action.kind)
    setResult(null)
    try {
      if (onAction) await onAction(action, { signal: request.signal })
      else
        await previewAction(request.signal, action.kind === "primary" ? 900 : 0)
      if (
        !mounted.current ||
        request.signal.aborted ||
        controller.current !== request
      )
        return
      const title = onAction
        ? "Requested action completed."
        : "Button action preview complete."
      setResult({ tone: "success", title })
      try {
        onNotice?.(title)
      } catch {
        /* Observers do not alter the action result. */
      }
    } catch (error) {
      if (
        !mounted.current ||
        request.signal.aborted ||
        controller.current !== request
      )
        return
      setResult({
        tone: "error",
        title:
          error instanceof ButtonActionError && error.message.trim()
            ? error.message
            : "Could not complete the action. Try again.",
      })
    } finally {
      if (mounted.current && controller.current === request) {
        controller.current = null
        setPending(null)
      }
    }
  }
  return (
    <ButtonExampleFrame radius={radius}>
      <span className="button-example-overline">
        YOUR NEXT GREAT IDEA STARTS HERE.
      </span>
      <div className="button-example-focus">
        <Button
          type="button"
          variant={variant}
          size={size}
          disabled={unavailable}
          aria-busy={pending === "primary"}
          onClick={() => void run({ kind: "primary" })}
        >
          {pending === "primary" ? (
            <Loader2
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Plus aria-hidden="true" />
          )}
          {pending === "primary" ? "Processing…" : label || "Create project"}
        </Button>
      </div>
      <p className="button-example-description">
        {variant === "ghost"
          ? "Ghost buttons have a transparent default background. Test highlighted states using the mouse or keyboard."
          : variant === "link"
            ? "An action button styled as a link. For real navigation, combine Button asChild with an anchor."
            : "Click to see loading and completion feedback."}
      </p>
      <div className="button-example-context">
        <span>In a product, it looks like this.</span>
        <div>
          <span>
            <Folder aria-hidden="true" />My project
          </span>
          <Button
            type="button"
            variant={variant}
            size="sm"
            disabled={unavailable}
            aria-busy={pending === "context"}
            onClick={() => void run({ kind: "context" })}
          >
            {pending === "context" ? (
              <Loader2
                className="animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Plus aria-hidden="true" />
            )}
            {pending === "context" ? "Processing…" : "New project"}
          </Button>
        </div>
      </div>
      <div className="button-example-feedback">
        {pending ? (
          <FormFeedback title="Processing the action." />
        ) : result ? (
          <FormFeedback
            tone={result.tone}
            title={result.title}
            onRetry={
              result.tone === "error" && !disabled
                ? () => void run(lastAction.current)
                : undefined
            }
          />
        ) : (
          <p className="button-example-note">
            {onAction
              ? "Results from the connected action appear here."
              : "In-memory demo. No actual creation, deletion, or persistence occurs."}
          </p>
        )}
      </div>
    </ButtonExampleFrame>
  )
}
`,ia=`"use client"

/** The shared frame and button-example.css are required for the selected button example. */
import type { CSSProperties, ReactNode } from "react"
import "./button-example.css"

export function ButtonExampleFrame({
  children,
  radius,
}: {
  children: ReactNode
  radius?: number
}) {
  const style =
    radius !== undefined && Number.isFinite(radius)
      ? ({ "--radius": Math.max(0, radius) + "px" } as CSSProperties)
      : undefined
  return (
    <section
      className="sul-button-example"
      style={style}
    >
      {children}
    </section>
  )
}
`,aa=`.sul-button-example {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--space-32) var(--space-16) var(--space-16);
  color: var(--foreground);
  text-align: center;
}

.sul-button-example .button-example-overline {
  font-size: var(--font-12);
  letter-spacing: 0.12em;
  color: var(--muted-foreground);
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-focus {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: var(--space-120);
}

.sul-button-example [data-slot="button"] {
  max-width: 100%;
  height: auto;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-description,
.sul-button-example .button-example-note {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-14);
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.sul-button-example .button-example-focus [data-size="default"] {
  min-height: calc(var(--theme-control-height) * 48 / 36);
}

.sul-button-example .button-example-focus [data-size="lg"] {
  min-height: calc(var(--theme-control-height) * 52 / 36);
}

.sul-button-example .button-example-context {
  width: 100%;
  max-width: var(--space-360);
  margin: var(--space-32) auto 0;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  text-align: left;
}

.sul-button-example .button-example-context > span {
  display: block;
  padding: var(--space-12) var(--space-16);
  border-bottom: var(--theme-border-width) solid var(--border);
  background: var(--muted);
  color: var(--foreground);
  font-size: var(--font-12);
}

.sul-button-example .button-example-context > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-12);
  padding: var(--space-16);
}

.sul-button-example .button-example-context > div > span {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  color: var(--foreground);
  font-size: var(--font-14);
}

.sul-button-example .button-example-context > div > span > svg {
  width: var(--space-16);
  height: var(--space-16);
  flex-shrink: 0;
}

.sul-button-example .button-example-feedback {
  max-width: var(--space-360);
  margin: var(--space-20) auto 0;
  text-align: left;
}

.sul-button-example .button-example-feedback [data-slot="alert-description"] {
  margin-top: var(--space-12);
}
`,oa=[`default`,`secondary`,`outline`,`ghost`,`link`,`destructive`];function sa(e,t={}){let n=oa[e];if(!n)throw Error(`Unknown button example: `+e);let r=[`sm`,`default`,`lg`].includes(t.size??``)?t.size:`default`,i=t.radius!==void 0&&Number.isFinite(t.radius)?`radius = `+Math.max(0,t.radius):`radius`;return`"use client"

/** One selected button example. Keep button-shared.tsx, ButtonExampleFrame.tsx,
 * button-example.csstogether. The shared frame and dedicated styles are required.
 * onAction Without a handler, this is an in-memory demo with no real creation, deletion, or persistence.
 */
import { ButtonView, type ButtonViewProps } from "./button-shared"

type Props = Omit<ButtonViewProps, "variant">
export default function Example({ size = ${JSON.stringify(r)}, label = ${JSON.stringify(t.label??`Create project`)}, disabled = ${!!t.disabled}, ${i}, ...props }: Props = {}) {
  return (
    <ButtonView
      {...props}
      variant="${n}"
      size={size}
      label={label}
      disabled={disabled}
      radius={radius}
    />
  )
}
export { ButtonView, ButtonActionError } from "./button-shared"
export type { ButtonViewProps, ButtonAction, ButtonRequestContext } from "./button-shared"
`}function ca(e,t={}){return[{path:`Example.tsx`,content:sa(e,t)},{path:`button-shared.tsx`,content:ra},{path:`ButtonExampleFrame.tsx`,content:ia},{path:`button-example.css`,content:aa}]}var la=[[`onAction`,`(action, { signal }) => Promise<void> | void`,`Connect primary/context actions to your application. Without callbacks, this is an in-memory demo.`],[`ButtonActionError`,`User-facing error`,`Only explicitly provided safe messages are shown. Other exceptions use generic guidance.`],[`size / label / disabled / radius`,`Size / string / boolean / number`,`Adjust the selected button's appearance and corners. This is an action button; compose real links using Button asChild.`],[`onNotice`,`(message: string) => void`,`Reports completion to your application. Your handler must honor signal to cancel real work.`]],ua=`"use client"

/** Selected TSX, client-table-shared.tsx, shared TableExampleFrame.tsx,
 * Keep team-table.css and payment-history.samples.json in the same folder.
 * No real payments, API queries, or persistence are implemented. Supply rows from your service.
 */
import {
  ClientTable,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "@/sample-data/previews/payment-history.samples.json"

export type PaymentRecord = {
  id: string
  invoiceId: string
  date: string
  amount: number
  currency: string
  status: string
}
export type PaymentHistoryViewProps = ClientTableStateProps<PaymentRecord> & {
  formatAmount?: (amount: number, currency: string) => string
  formatDate?: (date: string) => string
}
/** Date-only validation uses UTC fields solely for calendar validity, never timezone conversion. */
export function validPaymentDate(value: string) {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value)
  if (!match) return false
  const year = Number(match[1]),
    month = Number(match[2]),
    day = Number(match[3]),
    date = new Date(0)
  date.setUTCFullYear(year, month - 1, day)
  return (
    year >= 1 &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}
export function formatPaymentDate(value: string) {
  return validPaymentDate(value) ? value.replaceAll("-", ".") : "Check date"
}
export function formatPaymentAmount(amount: number, currency: string) {
  if (!Number.isFinite(amount)) return "Check amount"
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(amount)
  } catch {
    return amount.toLocaleString("en-US") + " " + currency
  }
}
export function PaymentHistoryView({
  formatAmount = formatPaymentAmount,
  formatDate = formatPaymentDate,
  ...props
}: PaymentHistoryViewProps) {
  const columns: readonly ClientColumn<PaymentRecord>[] = [
    {
      id: "invoiceId",
      label: "Invoice number",
      value: (row) => row.invoiceId,
      sortable: true,
    },
    {
      id: "date",
      label: "Date",
      value: (row) => row.date,
      sortValue: (row) => (validPaymentDate(row.date) ? row.date : null),
      sortable: true,
      render: (row) => formatDate(row.date),
    },
    {
      id: "amount",
      label: "Amount",
      value: (row) => row.amount,
      sortable: true,
      render: (row) => (
        <div className="client-table-number">
          <strong>{formatAmount(row.amount, row.currency)}</strong>
          <span data-row-muted>{row.currency}</span>
        </div>
      ),
    },
    { id: "status", label: "Status", value: (row) => row.status },
  ]
  const csvColumns = [
    ...columns.slice(0, 3),
    { label: "Currency", value: (row: PaymentRecord) => row.currency },
    columns[3],
  ]
  return (
    <ClientTable
      {...props}
      columns={columns}
      csvColumns={csvColumns}
      searchValues={(row) => [
        row.invoiceId,
        row.date,
        formatDate(row.date),
        row.amount,
        formatAmount(row.amount, row.currency),
        row.currency,
        row.status,
      ]}
      title="Payment history"
      description="Review invoices and payment status."
      searchLabel="Search payment history"
      searchPlaceholder="Search invoice number, date, or amount"
      statusLabel="Payment status filter"
      emptyLabel="No payment history recorded."
      loadingLabel="Loading payment history."
      unit=" records"
      filename="payment-history.csv"
      rowLabel={(row) => row.invoiceId}
    />
  )
}
export default function Example({
  rows = sampleData.rows,
  compact = false,
  ...props
}: Omit<PaymentHistoryViewProps, "rows"> & {
  rows?: readonly PaymentRecord[]
} = {}) {
  return (
    <PaymentHistoryView
      {...props}
      rows={rows}
      compact={compact}
    />
  )
}
`,da=`"use client"

/** Selected TSX with client-table-shared.tsx, TableExampleFrame.tsx, team-table.css,
 * projects-table.samples.jsonsave them together. The shared frame and dedicated CSS are also required.
 * A local list example with no real project persistence, APIs, or permission changes.
 */
import {
  ClientTable,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "@/sample-data/previews/projects-table.samples.json"

export type ProjectRecord = {
  id: string
  name: string
  owner: string
  category: string
  status: string
}
export type ProjectsTableViewProps = ClientTableStateProps<ProjectRecord>
const projectColumns: readonly ClientColumn<ProjectRecord>[] = [
  {
    id: "name",
    label: "Project",
    value: (row) => row.name,
    sortable: true,
    render: (row) => (
      <div className="client-table-record">
        <strong>{row.name}</strong>
        <span data-row-muted>{row.owner}</span>
      </div>
    ),
  },
  {
    id: "category",
    label: "Category",
    value: (row) => row.category,
    sortable: true,
  },
  { id: "status", label: "Status", value: (row) => row.status },
]
const projectCsvColumns = [
  { label: "Project", value: (row: ProjectRecord) => row.name },
  { label: "Owner", value: (row: ProjectRecord) => row.owner },
  { label: "Category", value: (row: ProjectRecord) => row.category },
  { label: "Status", value: (row: ProjectRecord) => row.status },
]
export function ProjectsTableView(props: ProjectsTableViewProps) {
  return (
    <ClientTable
      {...props}
      columns={projectColumns}
      csvColumns={projectCsvColumns}
      searchValues={(row) => [row.name, row.owner, row.category, row.status]}
      title="Project"
      description="Check the work your team is doing together."
      searchLabel="Search projects"
      searchPlaceholder="Search project, owner, or category"
      statusLabel="Project status filter"
      emptyLabel="No projects registered."
      loadingLabel="Loading the project list."
      unit=" items"
      filename="projects-table.csv"
      rowLabel={(row) => row.name}
    />
  )
}
export default function Example({
  rows = sampleData.rows,
  compact = false,
  ...props
}: Omit<ProjectsTableViewProps, "rows"> & {
  rows?: readonly ProjectRecord[]
} = {}) {
  return (
    <ProjectsTableView
      {...props}
      rows={rows}
      compact={compact}
    />
  )
}
`,eo=`"use client"

/** Shared logic for the three basic tables. Keep the selected entry TSX, shared frame, CSS, and JSON together. */
import { useEffect, useId, useState, type ReactNode } from "react"
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "@/components/ui/table"
import { FormFeedback } from "@/components/ui/form-feedback"
import { TableExampleFrame } from "./TableExampleFrame"

export type ClientRow = { id: string; status: string }
export type ClientSort = {
  columnId: string
  direction: "none" | "ascending" | "descending"
}
export type ClientColumn<Row> = {
  id: string
  label: string
  value: (row: Row) => string | number | null
  render?: (row: Row) => ReactNode
  sortable?: boolean
  sortValue?: (row: Row) => string | number | null
}
export type ClientTableStateProps<Row extends ClientRow> = {
  rows: readonly Row[]
  compact?: boolean
  pageSize?: number
  selectedIds?: readonly string[]
  onSelectionChange?: (ids: string[]) => void
  onNotice?: (message: string) => void
  disabled?: boolean
  loading?: boolean
  /** Supply a user-safe message, not a raw exception. No transport is implemented here. */
  error?: string
  onRetry?: () => void
}
type ClientTableProps<Row extends ClientRow> = ClientTableStateProps<Row> & {
  columns: readonly ClientColumn<Row>[]
  csvColumns?: readonly Pick<ClientColumn<Row>, "label" | "value">[]
  searchValues?: (row: Row) => readonly (string | number | null)[]
  title: string
  description: string
  searchLabel: string
  searchPlaceholder: string
  statusLabel: string
  emptyLabel: string
  loadingLabel: string
  unit: string
  filename: string
  rowLabel: (row: Row) => string
}

export function filterClientRows<Row extends ClientRow>(
  rows: readonly Row[],
  query: string,
  status: string | null,
  sort: ClientSort,
  columns: readonly ClientColumn<Row>[],
  searchValues?: (row: Row) => readonly (string | number | null)[],
) {
  const normalized = query.trim().toLocaleLowerCase()
  const filtered = rows.filter(
    (row) =>
      (searchValues?.(row) ?? columns.map((column) => column.value(row)))
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized) &&
      (status === null || row.status === status),
  )
  const column = columns.find((column) => column.id === sort.columnId)
  if (sort.direction === "none" || !column?.sortable) return filtered
  const value = column.sortValue ?? column.value
  return filtered.slice().sort((a, b) => {
    const left = value(a),
      right = value(b)
    const leftInvalid =
      left === null || (typeof left === "number" && !Number.isFinite(left))
    const rightInvalid =
      right === null || (typeof right === "number" && !Number.isFinite(right))
    if (leftInvalid || rightInvalid)
      return leftInvalid === rightInvalid ? 0 : leftInvalid ? 1 : -1
    const result =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right), "ko")
    return (sort.direction === "ascending" ? 1 : -1) * result
  })
}

export function clientTableCsv<Row>(
  rows: readonly Row[],
  columns: readonly Pick<ClientColumn<Row>, "label" | "value">[],
) {
  const quote = (value: string | number | null) => {
    const text =
      value === null || (typeof value === "number" && !Number.isFinite(value))
        ? ""
        : String(value)
    const safe =
      typeof value === "string" && /^[\\s\\u0000-\\u001f]*[=+@-]/.test(text)
        ? "'" + text
        : text
    return '"' + safe.replaceAll('"', '""') + '"'
  }
  return (
    "\\ufeff" +
    [
      columns.map((column) => column.label),
      ...rows.map((row) => columns.map((column) => column.value(row))),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\\r\\n")
  )
}

export function ClientTable<Row extends ClientRow>({
  rows,
  columns,
  csvColumns,
  searchValues,
  title,
  description,
  searchLabel,
  searchPlaceholder,
  statusLabel,
  emptyLabel,
  loadingLabel,
  unit,
  filename,
  rowLabel,
  compact = false,
  pageSize = 4,
  selectedIds,
  onSelectionChange,
  onNotice,
  disabled = false,
  loading = false,
  error,
  onRetry,
}: ClientTableProps<Row>) {
  const id = useId(),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState<string | null>(null)
  const [sort, setSort] = useState<ClientSort>({
      columnId: columns.find((column) => column.sortable)?.id ?? "",
      direction: "none",
    }),
    [page, setPage] = useState(0),
    [localSelected, setLocalSelected] = useState<string[]>([]),
    [exportError, setExportError] = useState(false)
  const members = [
    ...new Map(
      rows.filter((row) => row.id).map((row) => [row.id, row]),
    ).values(),
  ]
  const memberSignature = JSON.stringify(members.map((row) => row.id))
  const validIds = new Set(members.map((row) => row.id)),
    selected = new Set(
      (selectedIds ?? localSelected).filter((key) => validIds.has(key)),
    )
  const statuses = [...new Set(members.map((row) => row.status))],
    signature = JSON.stringify(statuses)
  const effectiveStatus =
    status !== null && statuses.includes(status) ? status : null
  const filtered = filterClientRows(
    members,
    query,
    effectiveStatus,
    sort,
    columns,
    searchValues,
  )
  const size =
    Number.isFinite(pageSize) && pageSize >= 1
      ? Math.min(100, Math.trunc(pageSize))
      : 4
  const pages = Math.max(1, Math.ceil(filtered.length / size)),
    currentPage = Math.min(page, pages - 1),
    shown = filtered.slice(currentPage * size, (currentPage + 1) * size)
  const allChecked =
      shown.length > 0 && shown.every((row) => selected.has(row.id)),
    partlyChecked = shown.some((row) => selected.has(row.id))
  const unavailable = disabled || loading
  useEffect(() => {
    if (page !== currentPage) setPage(currentPage)
  }, [page, currentPage])
  useEffect(() => {
    if (status !== null && !JSON.parse(signature).includes(status)) {
      setStatus(null)
      setPage(0)
    }
  }, [signature, status])
  useEffect(() => {
    if (selectedIds !== undefined) return
    const ids = new Set<string>(JSON.parse(memberSignature))
    setLocalSelected((previous) =>
      previous.every((key) => ids.has(key))
        ? previous
        : previous.filter((key) => ids.has(key)),
    )
  }, [memberSignature, selectedIds])
  function choose(ids: Iterable<string>) {
    if (unavailable) return
    const next = [...new Set(ids)].filter((key) => validIds.has(key))
    if (selectedIds === undefined) setLocalSelected(next)
    onSelectionChange?.(next)
  }
  function togglePage(checked: boolean) {
    const next = new Set(selected)
    for (const row of shown)
      if (checked) next.add(row.id)
      else next.delete(row.id)
    choose(next)
  }
  function clearFilters() {
    setQuery("")
    setStatus(null)
    setPage(0)
  }
  function download() {
    if (unavailable || !filtered.length) return
    try {
      const url = URL.createObjectURL(
        new Blob([clientTableCsv(filtered, csvColumns ?? columns)], {
          type: "text/csv;charset=utf-8",
        }),
      )
      const link = document.createElement("a")
      link.href = url
      link.download = filename
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      setExportError(false)
      try {
        onNotice?.(
          "Current search results " +
            filtered.length +
            unit +
            "CSV export started.",
        )
      } catch {
        /* Observers do not change the download result. */
      }
    } catch {
      setExportError(true)
    }
  }
  return (
    <TableExampleFrame compact={compact}>
      <header className="team-table-heading">
        <div>
          <h3 id={id + "-title"}>
            {title} <Badge variant="secondary">{members.length}</Badge>
          </h3>
          <p>{description}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={unavailable || !filtered.length}
          onClick={download}
        >
          <Download aria-hidden="true" />
          Export CSV
        </Button>
      </header>
      <div className="team-table-toolbar">
        <div className="team-table-search">
          <label
            className="sr-only"
            htmlFor={id + "-search"}
          >
            {searchLabel}
          </label>
          <Search aria-hidden="true" />
          <Input
            id={id + "-search"}
            value={query}
            maxLength={200}
            disabled={unavailable}
            placeholder={searchPlaceholder}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
          />
        </div>
        <Select
          value={effectiveStatus === null ? "all" : "status:" + effectiveStatus}
          disabled={unavailable}
          onValueChange={(value) => {
            setStatus(value === "all" ? null : value.slice(7))
            setPage(0)
          }}
        >
          <SelectTrigger aria-label={statusLabel}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            className="sul-team-table-popup"
            position="popper"
            collisionPadding={16}
          >
            <SelectItem value="all">All statuses</SelectItem>
            {statuses.map((value) => (
              <SelectItem
                key={value}
                value={"status:" + value}
              >
                {value || "Unspecified"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {loading ? (
        <div className="team-table-feedback">
          <FormFeedback title={loadingLabel} />
        </div>
      ) : error ? (
        <div className="team-table-feedback">
          <FormFeedback
            tone="error"
            title={error}
            onRetry={disabled ? undefined : onRetry}
          />
        </div>
      ) : null}
      {exportError && (
        <div className="team-table-feedback">
          <FormFeedback
            tone="error"
            title="Could not save the CSV file."
            onRetry={unavailable ? undefined : download}
          />
        </div>
      )}
      <Table
        tabIndex={0}
        aria-labelledby={id + "-title"}
        aria-busy={loading}
      >
        <TableCaption className="sr-only">
          {title} List. Receives all rows for client-side search, filtering, sorting, and pagination.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="team-table-check-cell">
              <label
                className="team-table-check-target"
                htmlFor={id + "-all"}
              >
                <Checkbox
                  id={id + "-all"}
                  aria-label="Select all on this page"
                  checked={
                    allChecked ? true : partlyChecked ? "indeterminate" : false
                  }
                  disabled={unavailable || !shown.length}
                  onCheckedChange={(checked) => togglePage(checked === true)}
                />
              </label>
            </TableHead>
            {columns.map((column) => (
              <TableHead
                key={column.id}
                aria-sort={
                  sort.columnId === column.id ? sort.direction : undefined
                }
              >
                {column.sortable ? (
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={unavailable}
                    onClick={() => {
                      setSort((current) => ({
                        columnId: column.id,
                        direction:
                          current.columnId !== column.id ||
                          current.direction === "none"
                            ? "ascending"
                            : current.direction === "ascending"
                              ? "descending"
                              : "none",
                      }))
                      setPage(0)
                    }}
                    aria-label={
                      column.label +
                      " Sort: " +
                      (sort.columnId !== column.id || sort.direction === "none"
                        ? "Default order"
                        : sort.direction === "ascending"
                          ? "Ascending"
                          : "Descending")
                    }
                    data-sort={
                      sort.columnId === column.id ? sort.direction : "none"
                    }
                    data-sort-column={column.id}
                  >
                    {column.label}
                    <ArrowDownUp aria-hidden="true" />
                  </Button>
                ) : (
                  column.label
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((row) => (
            <TableRow
              key={row.id}
              data-state={selected.has(row.id) ? "selected" : undefined}
            >
              <TableCell className="team-table-check-cell">
                <label
                  className="team-table-check-target"
                  htmlFor={id + "-row-" + encodeURIComponent(row.id)}
                >
                  <Checkbox
                    id={id + "-row-" + encodeURIComponent(row.id)}
                    aria-label={rowLabel(row) + " Select"}
                    checked={selected.has(row.id)}
                    disabled={unavailable}
                    onCheckedChange={(checked) => {
                      const next = new Set(selected)
                      if (checked === true) next.add(row.id)
                      else next.delete(row.id)
                      choose(next)
                    }}
                  />
                </label>
              </TableCell>
              {columns.map((column) => (
                <TableCell key={column.id}>
                  {column.render ? (
                    column.render(row)
                  ) : column.id === "status" ? (
                    <Badge variant="secondary">
                      {String(column.value(row) ?? "") || "Unspecified"}
                    </Badge>
                  ) : (
                    String(column.value(row) ?? "")
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {!shown.length && (
            <TableRow>
              <TableCell colSpan={columns.length + 1}>
                <div className="team-table-empty">
                  <Search aria-hidden="true" />
                  <strong>
                    {loading
                      ? loadingLabel
                      : members.length
                        ? "No matching results."
                        : emptyLabel}
                  </strong>
                  {!loading && members.length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      disabled={disabled}
                      onClick={clearFilters}
                    >
                      Reset filters
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <footer className="team-table-footer">
        <div>
          <p role="status">
            Total {filtered.length}
            {unit} · {filtered.length ? currentPage * size + 1 : 0}–
            {Math.min((currentPage + 1) * size, filtered.length)} · Selected{" "}
            {selected.size}
            {unit}
          </p>
          <Button
            type="button"
            variant="ghost"
            disabled={unavailable || !selected.size}
            onClick={() => choose([])}
          >
            Deselect
          </Button>
        </div>
        <nav aria-label={title + " Page"}>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={unavailable || currentPage === 0}
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <span>
            {currentPage + 1} / {pages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={unavailable || currentPage + 1 >= pages}
            onClick={() => setPage(currentPage + 1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </nav>
      </footer>
      <p className="team-table-note">
        Selection persists through search, filter, and page changes. CSV exports all current search results.
      </p>
    </TableExampleFrame>
  )
}
`,to=`"use client"

/** Selected TSX with client-table-shared.tsx, TableExampleFrame.tsx, team-table.css,
 * team-members.samples.jsonsave them together. The shared frame and dedicated CSS are also required.
 * Local search, sorting, selection, and pagination over all rows, with no fixed API or storage.
 */
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ClientTable,
  filterClientRows,
  clientTableCsv,
  type ClientColumn,
  type ClientTableStateProps,
} from "./client-table-shared"
import sampleData from "@/sample-data/previews/team-members.samples.json"

export type TeamMember = {
  id: string
  name: string
  email: string
  role: string
  status: string
}
export type TeamMemberSort = "none" | "ascending" | "descending"
export type TeamMembersViewProps = ClientTableStateProps<TeamMember>
const memberColumns: readonly ClientColumn<TeamMember>[] = [
  {
    id: "name",
    label: "Name",
    value: (row) => row.name,
    sortable: true,
    render: (row) => (
      <div className="team-table-person">
        <Avatar>
          <AvatarFallback>{Array.from(row.name)[0] || "?"}</AvatarFallback>
        </Avatar>
        <div>
          <strong>{row.name}</strong>
          <span data-row-muted>{row.email}</span>
        </div>
      </div>
    ),
  },
  { id: "role", label: "Permissions", value: (row) => row.role },
  { id: "status", label: "Status", value: (row) => row.status },
]
const memberCsvColumns = [
  { label: "Name", value: (row: TeamMember) => row.name },
  { label: "Email", value: (row: TeamMember) => row.email },
  { label: "Permissions", value: (row: TeamMember) => row.role },
  { label: "Status", value: (row: TeamMember) => row.status },
]
const searchMember = (row: TeamMember) => [
  row.name,
  row.email,
  row.role,
  row.status,
]
export function filterTeamMembers(
  rows: readonly TeamMember[],
  query: string,
  status: string | null,
  sort: TeamMemberSort,
) {
  return filterClientRows(
    rows,
    query,
    status,
    { columnId: "name", direction: sort },
    memberColumns,
    searchMember,
  )
}
export function teamMembersCsv(rows: readonly TeamMember[]) {
  return clientTableCsv(rows, memberCsvColumns)
}
export function TeamMembersView(props: TeamMembersViewProps) {
  return (
    <ClientTable
      {...props}
      columns={memberColumns}
      csvColumns={memberCsvColumns}
      searchValues={searchMember}
      title="Team members"
      description="The people building this product together."
      searchLabel="Search team members"
      searchPlaceholder="Search name, email, or role"
      statusLabel="Member status filter"
      emptyLabel="No team members registered."
      loadingLabel="Loading members."
      unit=" people"
      filename="team-members.csv"
      rowLabel={(row) => row.name}
    />
  )
}
export default function Example({
  rows = sampleData.rows,
  compact = false,
  ...props
}: Omit<TeamMembersViewProps, "rows"> & { rows?: readonly TeamMember[] } = {}) {
  return (
    <TeamMembersView
      {...props}
      rows={rows}
      compact={compact}
    />
  )
}
`,no=`"use client"

/** Keep the selected table TSX, shared logic, this frame, team-table.css, and JSON together.
 * The shared frame and dedicated CSS are also required. This file imports the CSS.
 */
import type { ReactNode } from "react"
import "./team-table.css"

export function TableExampleFrame({
  children,
  compact = false,
}: {
  children: ReactNode
  compact?: boolean
}) {
  return (
    <section
      className="sul-team-table sul-client-table"
      data-compact={compact}
    >
      {children}
    </section>
  )
}
`,ro=`.sul-team-table {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--font-14);
  line-height: 1.6;
  container-type: inline-size;
  container-name: sul-team-table;
}

.sul-team-table *,
.sul-team-table *::before,
.sul-team-table *::after {
  box-sizing: border-box;
}

.sul-team-table .team-table-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-16);
  padding: var(--space-20);
}

.sul-team-table .team-table-heading h3 {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin: 0 0 var(--space-4);
  font-size: var(--font-18);
  font-weight: 600;
}

.sul-team-table .team-table-heading p,
.sul-team-table .team-table-person span {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-13);
}

.sul-team-table [data-slot="button"],
.sul-team-table [data-slot="input"],
.sul-team-table [data-slot="select-trigger"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  height: auto;
  font-size: var(--font-14);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-team-table .team-table-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(
      var(--space-140),
      var(--space-180)
    );
  gap: var(--space-12);
  padding: 0 var(--space-20) var(--space-20);
}

.sul-team-table .team-table-toolbar [data-slot="select-trigger"] {
  width: 100%;
}

.sul-team-table .team-table-search {
  position: relative;
  min-width: 0;
}

.sul-team-table .team-table-search > svg {
  position: absolute;
  top: var(--space-14);
  left: var(--space-12);
  width: var(--space-16);
  height: var(--space-16);
  color: var(--muted-foreground);
  pointer-events: none;
}

.sul-team-table .team-table-search input {
  padding-left: var(--space-36);
}

.sul-team-table [data-slot="table"] {
  min-width: var(--space-520);
}

.sul-team-table [data-slot="table"]:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: calc(var(--space-2) * -1);
}

.sul-team-table [data-slot="table-cell"] {
  padding: var(--space-12);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-team-table[data-compact="true"] [data-slot="table-cell"] {
  padding-block: var(--space-4);
}

.sul-team-table .team-table-check-cell {
  width: var(--space-60);
  padding: var(--space-4) var(--space-8);
}

.sul-team-table .team-table-check-target {
  display: inline-flex;
  width: var(--space-44);
  min-height: var(--space-44);
  align-items: center;
  justify-content: center;
}

.sul-team-table .team-table-person {
  display: flex;
  min-width: var(--space-180);
  max-width: var(--space-300);
  align-items: center;
  gap: var(--space-10);
}

.sul-team-table .team-table-person > div:last-child {
  display: grid;
  min-width: 0;
}

.sul-team-table .team-table-person strong {
  font-weight: 500;
}

.sul-team-table .team-table-feedback {
  margin: 0 var(--space-20) var(--space-20);
}

.sul-team-table .team-table-empty {
  display: grid;
  justify-items: center;
  gap: var(--space-16);
  padding: var(--space-28);
}

.sul-team-table .team-table-footer,
.sul-team-table .team-table-footer > div,
.sul-team-table .team-table-footer nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-12);
}

.sul-team-table .team-table-footer {
  justify-content: space-between;
  padding: var(--space-16) var(--space-20) var(--space-12);
}

.sul-team-table .team-table-footer p {
  margin: 0;
  font-size: var(--font-13);
}

.sul-team-table .team-table-footer nav [data-slot="button"] {
  min-width: var(--space-44);
}

.sul-team-table .team-table-note {
  margin: 0;
  padding: 0 var(--space-20) var(--space-20);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  overflow-wrap: anywhere;
}

.sul-team-table-popup [data-slot="select-item"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

@container sul-team-table (max-width: 480px) {
  .sul-team-table .team-table-toolbar {
    grid-template-columns: minmax(0, 1fr);
  }

  .sul-team-table .team-table-heading,
  .sul-team-table .team-table-footer {
    padding-inline: var(--space-16);
  }

  .sul-team-table .team-table-toolbar,
  .sul-team-table .team-table-note {
    padding-inline: var(--space-16);
  }
}

.sul-team-table [data-state="selected"] .team-table-person span {
  color: var(--foreground);
}

.sul-team-table [data-slot="badge"] {
  max-width: var(--space-180);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-team-table .client-table-record,
.sul-team-table .client-table-number {
  display: grid;
  min-width: 0;
  gap: var(--space-2);
}
.sul-team-table .client-table-number {
  text-align: end;
  font-variant-numeric: tabular-nums;
}
.sul-team-table [data-row-muted] {
  color: var(--muted-foreground);
  font-size: var(--font-13);
}
.sul-team-table [data-state="selected"] [data-row-muted] {
  color: var(--foreground);
}
`,B={components:[`table`,`checkbox`,`input`,`button`,`select`,`badge`,`avatar`,`form-feedback`],summary:`Team-member previews and copied code share the same source. Keep the selected TSX, TableExampleFrame.tsx, team-table.css, and sample JSON together.`,integration:`Pass the full member list to TeamMembersView's rows prop. Search, sorting, filters, and pagination run in the browser without a fixed API. Control selection with selectedIds and onSelectionChange; loading, error, and onRetry display application state. Only pass user-facing error text. Server pagination requires a separate contract. CSV exports all current search results, not only selected rows.`,props:[[`rows`,`readonly TeamMember[]`,`The complete list with unique, stable id, name, email, role, and status.`],[`selectedIds / onSelectionChange`,`readonly string[] / function`,`Controls selection. If omitted, internal state persists through search and pagination changes.`],[`compact / pageSize`,`boolean / number`,`Adjusts row density and page size. Defaults to 4 members; valid range is 1–100.`],[`loading / error / onRetry`,`boolean / string / function`,`Displays application loading, user-facing errors, and retry. No actual API is connected.`],[`disabled / onNotice`,`boolean / function`,`Connects read-only locking and general guidance.`]]};function io(e,t=!1){let n=[to,ua,da][e],r=[`TeamMembersExample.tsx`,`PaymentHistoryExample.tsx`,`ProjectsTableExample.tsx`],i=n.replace(/(export default function Example\(\{[\s\S]*?\bcompact\s*=\s*)false/,(e,n)=>n+String(t)),q=a(i,r[e]);return[q[0],{path:`client-table-shared.tsx`,content:eo},{path:`TableExampleFrame.tsx`,content:no},{path:`team-table.css`,content:ro},...q.slice(1)]}function V(e){let t=[`TeamMember`,`PaymentRecord`,`ProjectRecord`],n=[`TeamMembersView`,`PaymentHistoryView`,`ProjectsTableView`],r=[`TeamMembersExample.tsx`,`PaymentHistoryExample.tsx`,`ProjectsTableExample.tsx`];return{...B,components:e===0?B.components:B.components.filter(e=>e!==`avatar`),source:`src/components/examples/`+r[e],summary:`The selected table preview and copied code share the same source. Keep its entry TSX, client-table-shared.tsx, TableExampleFrame.tsx, team-table.css, and JSON together. The shared frame and dedicated CSS are required.`,integration:n[e]+`receives the full list through rows. Shared logic handles search, filters, sorting, selection, and pagination without a real API. Connect selectedIds/onSelectionChange and loading/error/onRetry in your application. CSV exports all current search results, not server-paginated data or only selected rows.`+(e===1?` Supply amounts as numbers, dates as YYYY-MM-DD, and currencies as three-letter codes. Amount sorting compares original numbers without currency conversion. Customize display with formatAmount/formatDate.`:``),props:[[`rows`,`readonly `+t[e]+`[]`,`The complete list with unique, stable IDs and statuses.`],...B.props.slice(1),...e===1?[[`formatAmount / formatDate`,`Function`,`Customizes currency/date display. Sorting and CSV use original values.`]]:[]]}}var ao={"input-groups/0":`"use client"
import sampleData from "@/sample-data/previews/input-group-example.samples.json"
import { useId, useState } from "react"
import { Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"Search projects"}</FieldLabel>
        <InputGroup
          aria-label={"Search projects"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupInput
              id={id}
              value={value}
              type={"text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={"Project name"}
            />
          }
          {
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
          }
          <InputGroupAddon align={"inline-end"}>
            {
              <InputGroupButton
                disabled={!value}
                aria-label="Clear search"
                onClick={() => {
                  setValue("")
                  document.getElementById(id)?.focus()
                }}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            }
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {
            "Searches only sample projects. Connect real search in your service."
          }
        </FieldDescription>
      </Field>
      {
        <>
          <p role="status">{results.length} results</p>
          <ul className="grid gap-2">
            {results.map((name) => (
              <li
                key={name}
                className="rounded-lg border p-3"
              >
                {name}
              </li>
            ))}
          </ul>
        </>
      }
    </section>
  )
}
`,"input-groups/1":`"use client"
import sampleData from "@/sample-data/previews/input-group-example.samples.json"
import { useId, useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"Sample password"}</FieldLabel>
        <InputGroup
          aria-label={"Enter password"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupInput
              id={id}
              value={value}
              type={!visible ? "password" : "text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={"Test string"}
            />
          }

          <InputGroupAddon align={"inline-end"}>
            {
              <InputGroupButton
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                aria-controls={id}
                onClick={() => setVisible(!visible)}
              >
                {visible ? (
                  <EyeOff aria-hidden="true" />
                ) : (
                  <Eye aria-hidden="true" />
                )}
              </InputGroupButton>
            }
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {
            "Hides the password again when focus leaves the input group. Use a test string instead of a real password."
          }
        </FieldDescription>
      </Field>
    </section>
  )
}
`,"input-groups/2":`"use client"
import sampleData from "@/sample-data/previews/input-group-example.samples.json"
import { useId, useState } from "react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"Team notes"}</FieldLabel>
        <InputGroup
          aria-label={"Enter a note"}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {
            <InputGroupTextarea
              id={id}
              value={value}
              maxLength={280}
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder="Enter a note to share with your team."
            />
          }

          <InputGroupAddon align={"block-end"}>
            {<InputGroupText>{value.length}/280 characters</InputGroupText>}
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {"Maximum 280 characters. Stored only in screen memory."}
        </FieldDescription>
      </Field>
    </section>
  )
}
`,"button-groups/0":`"use client"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
export default function Example() {
  const [page, setPage] = useState(1)
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"Pagination"}</h2>
      {
        <>
          <ul className="grid gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <li
                key={index}
                className="rounded-lg border p-3"
              >
                Sample project {(page - 1) * 4 + index + 1}
              </li>
            ))}
          </ul>
          <ButtonGroup aria-label="Sample list pagination">
            <Button
              type="button"
              variant="outline"
              disabled={page === 1}
              aria-label="Previous page"
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{page} / 3</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={page === 3}
              aria-label="Next page"
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </ButtonGroup>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Use Tab to reach each button. Connect real data changes to your
        application's callbacks.
      </p>
    </section>
  )
}
`,"button-groups/1":`"use client"
import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
export default function Example() {
  const [zoom, setZoom] = useState(100)
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"Zoom"}</h2>
      {
        <>
          <ButtonGroup
            orientation="vertical"
            aria-label="Preview zoom"
          >
            <Button
              type="button"
              variant="outline"
              disabled={zoom >= 150}
              aria-label="Zoom in"
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{zoom}%</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={zoom <= 50}
              aria-label="Zoom out"
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <p style={{ fontSize: "calc(var(--font-16) * " + zoom / 100 + ")" }}>
            A workspace built from small combinations.
          </p>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Use Tab to reach each button. Connect real data changes to your
        application's callbacks.
      </p>
    </section>
  )
}
`,"button-groups/2":`"use client"
import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
export default function Example() {
  const [message, setMessage] = useState("")
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"Save action"}</h2>
      {
        <>
          <ButtonGroup aria-label="Save document">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMessage("Draft saved in screen memory.")}
            >
              Save draft
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Other save actions"
                >
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                collisionPadding={16}
              >
                <DropdownMenuItem
                  onSelect={() => setMessage("Saved a copy in screen memory.")}
                >
                  Save a copy
                </DropdownMenuItem>
                <DropdownMenuItem disabled>Publish to server</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <p role="status">{message || "Choose a save action."}</p>
        </>
      }
      <p className="text-sm text-muted-foreground">
        Use Tab to reach each button. Connect real data changes to your
        application's callbacks.
      </p>
    </section>
  )
}
`,"sliders/0":`"use client"
import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState([40])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "Notification volume"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={1}
        minStepsBetweenThumbs={0}
        orientation={"horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={[title]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"%"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "Controls enabled" : "Controls locked"}
      </Button>
      <p className="text-sm text-muted-foreground">
        Use arrow keys to adjust, and Home/End to reach the minimum/maximum.
        Range handles cannot cross.
      </p>
      <p role="status">
        {committed
          ? "Confirmed value: " + committed
          : "Try changing the value."}
      </p>
    </section>
  )
}
`,"sliders/1":`"use client"
import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState([20, 80])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "Budget range"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={5}
        minStepsBetweenThumbs={1}
        orientation={"horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={["Minimum budget", "Maximum budget"]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"× KRW 10,000"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "Controls enabled" : "Controls locked"}
      </Button>
      <p className="text-sm text-muted-foreground">
        Use arrow keys to adjust, and Home/End to reach the minimum/maximum.
        Range handles cannot cross.
      </p>
      <p role="status">
        {committed
          ? "Confirmed value: " + committed
          : "Try changing the value."}
      </p>
    </section>
  )
}
`,"sliders/2":`"use client"
import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
export default function Example() {
  const id = useId()
  const [value, setValue] = useState([40])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title = "Preview brightness"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={1}
        minStepsBetweenThumbs={0}
        orientation={"vertical"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={[title]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {"%"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "Controls enabled" : "Controls locked"}
      </Button>
      <p className="text-sm text-muted-foreground">
        Use arrow keys to adjust, and Home/End to reach the minimum/maximum.
        Range handles cannot cross.
      </p>
      <p role="status">
        {committed
          ? "Confirmed value: " + committed
          : "Try changing the value."}
      </p>
    </section>
  )
}
`,"toggle-groups/0":`"use client"
import { useState } from "react"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function Example() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "Left alignment",
    center: "Center alignment",
    right: "Right alignment",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"Single alignment selection"}</h2>
      {
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={"horizontal"}
          spacing={2}
          variant="outline"
          aria-label="Paragraph alignment"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={false}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        Create your team's next idea together.
      </p>
      <p role="status">{labels[align as keyof typeof labels]}</p>
      <p className="text-sm text-muted-foreground">
        Move with arrow keys and select with Space. Single alignment always
        keeps one selection.
      </p>
    </section>
  )
}
`,"toggle-groups/1":`"use client"
import { useState } from "react"
import { Bold, Italic, Underline } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function Example() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">
        {"Multiple formatting selection"}
      </h2>
      {
        <ToggleGroup
          type="multiple"
          value={format}
          onValueChange={setFormat}
          variant="outline"
          aria-label="Text formatting"
        >
          <ToggleGroupItem
            value="bold"
            aria-label="Bold"
          >
            <Bold aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="italic"
            aria-label="Italic"
          >
            <Italic aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="underline"
            aria-label="Underline"
          >
            <Underline aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        Create your team's next idea together.
      </p>
      <p role="status">
        {format.length
          ? "Selected formatting: " + format.join(", ")
          : "No formatting selected"}
      </p>
      <p className="text-sm text-muted-foreground">
        Move with arrow keys and select with Space. Single alignment always
        keeps one selection.
      </p>
    </section>
  )
}
`,"toggle-groups/2":`"use client"
import { useState } from "react"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
export default function Example() {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "Left alignment",
    center: "Center alignment",
    right: "Right alignment",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">{"Vertical alignment tools"}</h2>
      {
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={"vertical"}
          spacing={0}
          variant="outline"
          aria-label="Paragraph alignment"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={true}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      }
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        Create your team's next idea together.
      </p>
      <p role="status">{labels[align as keyof typeof labels]}</p>
      <p className="text-sm text-muted-foreground">
        Move with arrow keys and select with Space. Single alignment always
        keeps one selection.
      </p>
    </section>
  )
}
`,"form-feedback/0":`"use client"
import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function Example({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = false
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "Enter a team name.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "Enter a valid email.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
      }
      setFeedback({ tone: "success", title: "Team settings saved." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error ? error.message : "Could not save. Try again.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>Team name</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>Contact email</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            Try a sample address such as test@example.com.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "Saving…" : "Save team settings"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "Runs the save callback supplied by your application."
          : "An in-memory example. Connect real saving through onSave."}
      </p>
    </form>
  )
}
`,"form-feedback/1":`"use client"
import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function Example({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false),
    attempts = useRef(0)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = false
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "Enter a team name.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "Enter a valid email.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
        if (attempts.current++ === 0)
          throw new Error("Save integration failed. Your input is preserved.")
      }
      setFeedback({ tone: "success", title: "Team settings saved." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error ? error.message : "Could not save. Try again.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>Team name</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>Contact email</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            Try a sample address such as test@example.com.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "Saving…" : "Save team settings"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "Runs the save callback supplied by your application."
          : "An in-memory example. Connect real saving through onSave."}
      </p>
    </form>
  )
}
`,"form-feedback/2":`"use client"
import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"
type Draft = {
  name: string
  email: string
}
type Props = {
  onSave?: (value: Draft) => Promise<void> | void
}
export default function Example({ onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = true
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "Enter a team name.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "Enter a valid email.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
      }
      setFeedback({ tone: "success", title: "Team settings saved." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error ? error.message : "Could not save. Try again.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      {
        <FormFeedback title="Read-only example">
          Restrict input and saving according to service permissions.
        </FormFeedback>
      }
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>Team name</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>Contact email</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            Try a sample address such as test@example.com.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "Saving…" : "Save team settings"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "Runs the save callback supplied by your application."
          : "An in-memory example. Connect real saving through onSave."}
      </p>
    </form>
  )
}
`,"search-selects/0":`"use client"
import { useId, useState } from "react"
import { SearchSelect } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"
export default function Example() {
  const id = useId(),
    [value, setValue] = useState<string | null>(null)
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"Owner"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="Owner"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={undefined}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "Search, navigate with arrow keys, and select with Enter. Escape closes the popup and restores focus."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Selected value: {value ?? "None"}
      </p>
    </div>
  )
}
`,"search-selects/1":`"use client"
import { useId, useState } from "react"
import { SearchSelect } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"
export default function Example() {
  const id = useId(),
    [values, setValues] = useState<string[]>([])
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      <Field>
        <FieldLabel htmlFor={id}>{"Contributing owners"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="Contributing owners"
            multiple
            value={values}
            onValueChange={setValues}
            options={sampleData.options}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "Search, navigate with arrow keys, and select with Enter. Escape closes the popup and restores focus."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Selected value: {values.join(", ") || "None"}
      </p>
    </div>
  )
}
`,"search-selects/2":`"use client"
import { useCallback, useId, useState } from "react"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"
export default function Example() {
  const id = useId(),
    [value, setValue] = useState<string | null>(null)
  const [fail, setFail] = useState(false)
  const loadOptions = useCallback(
    async (query: string, signal: AbortSignal): Promise<SearchOption[]> => {
      // Replace this memory demo with the host's authenticated API; forward signal to fetch.
      await new Promise<void>((resolve, reject) => {
        if (signal.aborted) {
          reject(new DOMException("Aborted", "AbortError"))
          return
        }
        const timer = window.setTimeout(() => {
          signal.removeEventListener("abort", abort)
          resolve()
        }, 250)
        function abort() {
          window.clearTimeout(timer)
          reject(new DOMException("Aborted", "AbortError"))
        }
        signal.addEventListener("abort", abort, { once: true })
      })
      if (fail) throw Error("Sample search failure")
      return sampleData.options.filter((option) =>
        option.label.includes(query.trim()),
      )
    },
    [fail],
  )
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {
        <Button
          variant="outline"
          aria-pressed={fail}
          onClick={() => setFail((current) => !current)}
        >
          {fail ? "Disable simulated failure" : "Simulate search failure"}
        </Button>
      }
      <Field>
        <FieldLabel htmlFor={id}>{"Owner"}</FieldLabel>
        {
          <SearchSelect
            id={id}
            label="Owner"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={loadOptions}
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {
            "Searches memory instead of an external API. Each new search cancels the previous request."
          }
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Selected value: {value ?? "None"}
      </p>
    </div>
  )
}
`,"notifications/0":`"use client"
import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"
export default function Example() {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        Try the shared notification queue, dismissal, and actions. Connect real
        persistence through application callbacks.
      </p>
      {
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              toast.success(sampleData.saved, {
                id: id + "-success",
                toasterId: id,
              })
            }
          >
            Success notification
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(sampleData.failed, {
                id: id + "-error",
                toasterId: id,
                duration: Infinity,
                action: { label: "Retry", onClick: () => void save() },
              })
            }
          >
            Failure and retry
          </Button>
        </div>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="Work notifications"
      />
    </div>
  )
}
`,"notifications/1":`"use client"
import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"
export default function Example() {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        Try the shared notification queue, dismissal, and actions. Connect real
        persistence through application callbacks.
      </p>
      {
        <Button
          className="justify-self-start"
          disabled={busy}
          onClick={() => void save()}
        >
          {busy ? "Saving…" : "Async save notification"}
        </Button>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="Work notifications"
      />
    </div>
  )
}
`,"notifications/2":`"use client"
import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"
export default function Example() {
  const alive = useRef(true)
  const id = useId(),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        Try the shared notification queue, dismissal, and actions. Connect real
        persistence through application callbacks.
      </p>
      {
        <Button
          className="justify-self-start"
          onClick={() =>
            toast(sampleData.deleted, {
              id: id + "-success",
              toasterId: id,
              action: {
                label: "Undo",
                onClick: () => setMessage(sampleData.restored),
              },
            })
          }
        >
          Undo notification
        </Button>
      }
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="Work notifications"
      />
    </div>
  )
}
`,"content-states/0":`"use client"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"
export default function Example() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[0]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            Check again
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={"Create the first item"}
          onAction={retry}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"content-states/1":`"use client"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"
export default function Example() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  const item = sampleData.states[1]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            Check again
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={undefined}
          onAction={undefined}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"content-states/2":`"use client"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"
export default function Example() {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[2]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            Check again
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={undefined}
          onAction={retry}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"number-inputs/0":`"use client"
import { useId, useState } from "react"
import { NumberInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"
export default function Example() {
  const id = useId(),
    sample = sampleData.values[0]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("Submitted value: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={"en-US"}
            decimals={0}
            min={0}
            max={100}
            step={1}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Actual numeric value: {value === null ? "None" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Check value
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`,"number-inputs/1":`"use client"
import { useId, useState } from "react"
import { CurrencyInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"
export default function Example() {
  const id = useId(),
    sample = sampleData.values[1]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("Submitted value: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <CurrencyInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            min={0}
            max={1000000000}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Actual numeric value: {value === null ? "None" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Check value
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`,"number-inputs/2":`"use client"
import { useId, useState } from "react"
import { NumberInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"
export default function Example() {
  const id = useId(),
    sample = sampleData.values[2]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("Submitted value: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={"de-DE"}
            decimals={2}
            min={0}
            max={10000}
            step={0.25}
            required
            aria-describedby={id + "-hint"}
          />
        }
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Actual numeric value: {value === null ? "None" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Check value
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`},oo={buttons:[`DefaultButton`,`SecondaryButton`,`OutlineButton`,`GhostButton`,`LinkButton`,`DestructiveButton`],forms:[`CreateWorkspace`,`InviteTeamMember`,`WorkspaceLogin`],tables:[`TeamMembersTable`,`PaymentHistoryTable`,`ProjectsTable`,`StickyHeaderTable`,`WideDataTable`],dashboards:[`RevenueDashboard`,`AcquisitionDashboard`,`ActivityDashboard`],navigation:[`CollapsibleSidebar`,`HeaderNavigation`,`ProjectTabs`,`CommandSearch`,`PageNavigation`],feedback:[`InlineAlert`,`DeleteConfirmation`,`NotificationCenter`,`EmptyProjectState`,`LoadingAndError`],auth:[`EmailLogin`,`SignUp`,`PasswordReset`,`VerifyCode`,`SocialLogin`],onboarding:[`GettingStartedChecklist`,`SetupWizard`,`WorkspacePicker`,`InterestPicker`,`OnboardingComplete`],settings:[`ProfileSettings`,`NotificationSettings`,`TeamSettings`,`RolePermissions`,`AppearanceSettings`],billing:[`PlanComparison`,`ChangePlan`,`UsageMeter`,`InvoiceHistory`,`PaymentMethods`],selection:[`ProjectSelect`,`ProjectSearch`,`MultiProjectSelect`,`NoSearchResults`],dates:[`SingleDate`,`DateRange`,`RestrictedDate`,`QuickDateRange`],panels:[`DetailsSheet`,`EditSheet`,`FilterSheet`,`MobileDrawer`],help:[`ContextTooltip`,`MetricHelp`,`QuickSettings`,`MemberCard`],accordion:[`SingleAccordion`,`MultipleAccordion`,`DefaultOpenAccordion`,`SettingsAccordion`],uploads:[`SingleFileUpload`,`MultipleFileUpload`,`ImagePreviewUpload`,`UploadErrors`],layouts:[`SidebarLayout`,`TopNavigationLayout`,`DualNavigationLayout`,`MasterDetailLayout`,`CenteredLayout`,`SplitLayout`],workflows:[`ProjectManager`,`CustomerManager`,`TeamWorkspace`,`QueryWorkbench`],"input-groups":[`SearchInputGroup`,`PasswordInputGroup`,`MemoInputGroup`],"button-groups":[`PaginationButtons`,`ZoomButtons`,`SplitSaveButton`],sliders:[`VolumeSlider`,`BudgetRangeSlider`,`VerticalSlider`],"toggle-groups":[`SingleViewToggle`,`TextFormattingToggles`,`DisabledVerticalToggles`],"form-feedback":[`ValidatedForm`,`RetryableForm`,`ReadOnlyForm`],"search-selects":[`SearchSelect`,`MultiSearchSelect`,`AsyncSearchSelect`],notifications:[`NotificationActions`,`AsyncNotification`,`UndoNotification`],"content-states":[`EmptyContent`,`LoadingContent`,`RetryableContent`],"number-inputs":[`QuantityInput`,`CurrencyInput`,`LocalizedDecimalInput`]};function e(e,t,n){return e===`workflows`&&t<3?d(t).props:e===`layouts`?h(t).props:e===`uploads`?_(t).props:e===`accordion`?y(t).props:e===`help`?T(t).props:e===`panels`?O(t).props:e===`billing`?j(t).props:e===`feedback`?I(t).props:e===`navigation`?z(t).props:e===`buttons`?la:e===`tables`&&t<3?V(t).props:e===`forms`?[[[`onCreateWorkspace`,`onInviteMember`,`onLogin`][t],`(action, {signal}) => Promise<void> | void`,`Handles one request for the selected form. Without a callback, this is an in-memory demo.`],[`FormView / FormActionError`,`form-shared.tsx`,`Includes initial JSON, shared state/errors, and advanced integration contracts.`],[`onNotice / disabled`,`Function / boolean`,`Connect non-sensitive guidance and input/submission locking.`]]:e===`auth`?[[[`onLogin`,`onSignUp`,`onReset`,`onVerify`,`onSocialLogin`][t],`(action, {signal}) => Promise<void> | void`,`Handles only the selected authentication request. Resolve on success and throw AuthActionError on failure.`],[`onNotice / disabled`,`Function / boolean`,`Connects general guidance and input/action locking.`],[`Shared AuthView / AuthActionError`,`auth-shared.tsx`,`See the shared implementation file for advanced public contracts and reusable logic.`]]:n}function U(e){let t=e.find(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`));if(!t)throw Error(`Missing sample JSON`);return`import sampleData from "./${t.path}"
`}function W(e){let t=e.filter(e=>/\.[cm]?[jt]sx?$/.test(e.path)).map(e=>e.content).join(`
`),n=e.filter(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`)&&t.includes(`./`+e.path));return e.filter(e=>!e.path.endsWith(`.json`)||n.includes(e)||e.path.includes(`schema`)&&n.some(t=>e.path===t.path.replace(/\.samples\.json$/,`.schema.json`).replace(/^sample-data\.json$/,`sample-data.schema.json`)||e.path===`dashboard-data.schema.json`))}var so=`"use client"

/** Selected entry TSX with form-shared.tsx, InputExampleFrame.tsx, input-example.css,
 * forms-demo.samples.jsonin the same folder. The shared frame TSX and dedicated CSS are also required.
 * FormViewhas no API endpoint. Connect persistence, invitations, and authentication through application callbacks.
 * Passwords are never placed in JSON, storage, or notice callbacks and are discarded on navigation, success, or departure.
 */
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { ArrowRight, Eye, EyeOff, Layers2, Loader2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { FormFeedback } from "@/components/ui/form-feedback"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/forms-demo.samples.json"

export type FormMode = "workspace" | "invite" | "login"
export type FormDraft = {
  name: string
  email: string
  role: string
  updates: boolean
}
export type FormSample = {
  draft: FormDraft
  roles: readonly { value: string; label: string; description: string }[]
}
export type FormFieldErrors = Partial<
  Record<"name" | "email" | "role" | "password", string>
>
export type FormAction =
  | { kind: "workspace"; name: string; email: string; updates: boolean }
  | { kind: "invite"; email: string; role: string }
  | { kind: "login"; email: string; password: string }
export type FormRequestContext = { signal: AbortSignal }
export type FormViewProps = {
  mode: FormMode
  initialData: FormSample
  onAction?: (
    action: FormAction,
    context: FormRequestContext,
  ) => Promise<void> | void
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
}

/** Only deliberately user-safe errors are displayed. Other exceptions stay generic. */
export class FormActionError extends Error {
  readonly fieldErrors: FormFieldErrors
  constructor(message: string, fieldErrors: FormFieldErrors = {}) {
    super(message)
    this.name = "FormActionError"
    this.fieldErrors = fieldErrors
  }
}
const passwordMinimum = (value: number) =>
  Number.isFinite(value) ? Math.max(8, Math.min(128, Math.trunc(value))) : 8
export function validateFormFields(
  mode: FormMode,
  draft: FormDraft,
  password: string,
  roles: FormSample["roles"],
  minPasswordLength = 8,
): FormFieldErrors {
  const errors: FormFieldErrors = {}
  if (
    mode === "workspace" &&
    (!draft.name.trim() || draft.name.trim().length > 80)
  )
    errors.name = "Enter a workspace name of 1–80 characters."
  if (
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(draft.email.trim()) ||
    draft.email.trim().length > 254
  )
    errors.email = "Enter a valid email address."
  if (mode === "invite" && !roles.some((role) => role.value === draft.role))
    errors.role = "Choose a role for the invited teammate."
  if (
    mode === "login" &&
    (password.length < passwordMinimum(minPasswordLength) ||
      password.length > 128)
  )
    errors.password =
      "the password " +
      passwordMinimum(minPasswordLength) +
      "–128 characters required."
  return errors
}
const titles: Record<FormMode, string> = {
  workspace: "A space we build together.",
  invite: "Good work, together.",
  login: "Welcome back.",
}
const descriptions: Record<FormMode, string> = {
  workspace: "Create a workspace where new ideas can grow.",
  invite: "Invite teammates to work on the same project.",
  login: "Sign in to your workspace with email.",
}
const buttons: Record<FormMode, string> = {
  workspace: "Create workspace",
  invite: "Send invitation",
  login: "Sign in",
}
const demoCompleted: Record<FormMode, string> = {
  workspace: "Workspace creation preview complete",
  invite: "Invitation preview complete",
  login: "Login preview complete",
}
const completed: Record<FormMode, string> = {
  workspace: "Workspace creation request complete",
  invite: "Invitation request complete",
  login: "Login request complete",
}

export function FormView(props: FormViewProps) {
  // Retain ordinary drafts between examples; mode changes remount only sensitive state.
  // Changing initialData after mount does not overwrite edits. Use a key to reset explicitly.
  const [draft, setDraft] = useState<FormDraft>(() => ({
    ...props.initialData.draft,
  }))
  return (
    <FormScreen
      key={props.mode}
      {...props}
      draft={draft}
      onDraftChange={setDraft}
    />
  )
}
function FormScreen({
  mode,
  initialData,
  onAction,
  onNotice,
  disabled = false,
  minPasswordLength = 8,
  draft,
  onDraftChange,
}: FormViewProps & {
  draft: FormDraft
  onDraftChange: (value: FormDraft) => void
}) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    feedback = useRef<HTMLDivElement>(null)
  const [password, setPassword] = useState(""),
    [visible, setVisible] = useState(false)
  const [errors, setErrors] = useState<FormFieldErrors>({}),
    [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{
    tone: "error" | "success"
    title: string
  } | null>(null)
  const [focusTarget, setFocusTarget] = useState<"field" | "feedback" | null>(
    null,
  )
  const mounted = useRef(false),
    locked = useRef(false),
    controller = useRef<AbortController | null>(null)
  const demo = !onAction,
    unavailable = disabled || busy
  const roles = [
    ...new Map(
      initialData.roles
        .filter((role) => role.value)
        .map((role) => [role.value, role]),
    ).values(),
  ]
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.abort()
    }
  }, [])
  useEffect(() => {
    if (!focusTarget || busy) return
    const target =
      focusTarget === "field"
        ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
        : feedback.current
    target?.focus()
    setFocusTarget(null)
  }, [focusTarget, busy])
  function clearFeedback(key?: keyof FormFieldErrors) {
    if (key) setErrors((previous) => ({ ...previous, [key]: undefined }))
    setResult(null)
  }
  function update<K extends keyof FormDraft>(key: K, value: FormDraft[K]) {
    onDraftChange({ ...draft, [key]: value })
    clearFeedback(key === "updates" ? undefined : key)
  }
  async function submit(event?: FormEvent) {
    event?.preventDefault()
    if (
      locked.current ||
      disabled ||
      !mounted.current ||
      (mode === "invite" && !roles.length)
    )
      return
    const next = validateFormFields(
      mode,
      draft,
      password,
      roles,
      minPasswordLength,
    )
    setErrors(next)
    setResult(null)
    if (Object.keys(next).length) {
      setFocusTarget("field")
      return
    }
    const action: FormAction =
      mode === "workspace"
        ? {
            kind: "workspace",
            name: draft.name.trim(),
            email: draft.email.trim(),
            updates: draft.updates,
          }
        : mode === "invite"
          ? { kind: "invite", email: draft.email.trim(), role: draft.role }
          : { kind: "login", email: draft.email.trim(), password }
    const abort = new AbortController()
    controller.current = abort
    locked.current = true
    setBusy(true)
    setVisible(false)
    try {
      await onAction?.(action, { signal: abort.signal })
      if (!mounted.current || abort.signal.aborted) return
      setPassword("")
      setErrors({})
      const title = demo ? demoCompleted[mode] : completed[mode]
      setResult({ tone: "success", title })
      setFocusTarget("feedback")
      try {
        onNotice?.(title)
      } catch {
        /* Observers cannot turn success into failure. */
      }
    } catch (cause) {
      if (!mounted.current || abort.signal.aborted) return
      const safe = cause instanceof FormActionError,
        nextErrors: FormFieldErrors = {}
      const active: (keyof FormFieldErrors)[] =
        mode === "workspace"
          ? ["name", "email"]
          : mode === "invite"
            ? ["email", "role"]
            : ["email", "password"]
      if (safe)
        for (const field of active)
          if (
            typeof cause.fieldErrors[field] === "string" &&
            cause.fieldErrors[field]
          )
            nextErrors[field] = cause.fieldErrors[field]
      setErrors(nextErrors)
      setResult({
        tone: "error",
        title: safe
          ? cause.message || "Could not process the request."
          : "Could not process the request. Please try again shortly.",
      })
      setFocusTarget(Object.keys(nextErrors).length ? "field" : "feedback")
    } finally {
      if (mounted.current && !abort.signal.aborted) {
        locked.current = false
        setBusy(false)
      }
    }
  }
  return (
    <InputExampleFrame
      title={titles[mode]}
      description={descriptions[mode]}
      icon={
        mode === "invite" ? (
          <Users aria-hidden="true" />
        ) : (
          <Layers2 aria-hidden="true" />
        )
      }
    >
      <form
        ref={form}
        className="business-form"
        onSubmit={(event) => void submit(event)}
        noValidate
        aria-busy={busy}
      >
        {mode === "workspace" && (
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={id + "-name"}>Workspace name</FieldLabel>
            <Input
              id={id + "-name"}
              name="name"
              value={draft.name}
              disabled={unavailable}
              required
              maxLength={80}
              autoComplete="organization"
              placeholder="Example: Acme Studio"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? id + "-name-error" : undefined}
              onChange={(event) => update("name", event.target.value)}
            />
            <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
          </Field>
        )}
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>
            {mode === "invite" ? "Email to invite" : "Email"}
          </FieldLabel>
          <Input
            id={id + "-email"}
            name="email"
            type="email"
            value={draft.email}
            disabled={unavailable}
            required
            maxLength={254}
            autoComplete={
              demo ? "off" : mode === "login" ? "username" : "email"
            }
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? id + "-email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
        {mode === "invite" && (
          <Field data-invalid={!!errors.role}>
            <FieldLabel htmlFor={id + "-role"}>Permissions</FieldLabel>
            <Select
              value={
                roles.some((role) => role.value === draft.role)
                  ? draft.role
                  : ""
              }
              onValueChange={(value) => update("role", value)}
              disabled={unavailable || !roles.length}
            >
              <SelectTrigger
                id={id + "-role"}
                aria-invalid={!!errors.role}
                aria-describedby={
                  id +
                  "-role-hint" +
                  (errors.role ? " " + id + "-role-error" : "")
                }
              >
                <SelectValue placeholder="Choose role" />
              </SelectTrigger>
              <SelectContent
                className="sul-input-example-popup"
                position="popper"
                collisionPadding={16}
              >
                {roles.map((role) => (
                  <SelectItem
                    key={role.value}
                    value={role.value}
                  >
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription id={id + "-role-hint"}>
              {roles.find((role) => role.value === draft.role)?.description ??
                "No roles are available. Provide invitation roles from your application."}
            </FieldDescription>
            <FieldError id={id + "-role-error"}>{errors.role}</FieldError>
          </Field>
        )}
        {mode === "login" && (
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor={id + "-password"}>Password</FieldLabel>
            <InputGroup
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setVisible(false)
              }}
            >
              <InputGroupInput
                id={id + "-password"}
                name="password"
                type={visible ? "text" : "password"}
                value={password}
                disabled={unavailable}
                required
                maxLength={128}
                autoComplete={demo ? "off" : "current-password"}
                placeholder={
                  passwordMinimum(minPasswordLength) + "characters or more"
                }
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? id + "-password-error" : undefined
                }
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearFeedback("password")
                }}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  disabled={unavailable}
                  aria-label={visible ? "Hide password" : "Show password"}
                  aria-pressed={visible}
                  aria-controls={id + "-password"}
                  onClick={() => setVisible((value) => !value)}
                >
                  {visible ? (
                    <EyeOff aria-hidden="true" />
                  ) : (
                    <Eye aria-hidden="true" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError id={id + "-password-error"}>
              {errors.password}
            </FieldError>
          </Field>
        )}
        {mode === "workspace" && (
          <Field orientation="horizontal">
            <FieldLabel
              htmlFor={id + "-updates"}
              className="business-form-switch"
            >
              Receive product updates
              <Switch
                id={id + "-updates"}
                checked={draft.updates}
                disabled={unavailable}
                onCheckedChange={(value) => update("updates", value)}
              />
            </FieldLabel>
          </Field>
        )}
        <Button
          type="submit"
          className="business-form-submit"
          disabled={unavailable || (mode === "invite" && !roles.length)}
        >
          {busy ? (
            <>
              <Loader2
                className="animate-spin"
                aria-hidden="true"
              />
              Processing…
            </>
          ) : (
            <>
              {buttons[mode]}
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
      {busy && (
        <FormFeedback
          className="business-form-feedback"
          title="Processing the request."
        />
      )}
      {result && (
        <FormFeedback
          ref={feedback}
          tabIndex={-1}
          className="business-form-feedback"
          tone={result.tone}
          title={result.title}
          onRetry={result.tone === "error" ? () => void submit() : undefined}
          busy={unavailable}
        >
          {result.tone === "error"
            ? "Input is preserved. Review it and submit again."
            : demo
              ? "No account creation, invitation email, or login was performed."
              : "Connect the next screen and real data updates in your application."}
        </FormFeedback>
      )}
      <InputExampleNote>
        {demo
          ? "Demonstrates a sample screen flow only. Input is neither sent to a server nor persisted."
          : "Connect saving, invitations, and authentication through application callbacks. Validate authorization on the server too."}
      </InputExampleNote>
    </InputExampleFrame>
  )
}

export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  const mode: FormMode =
    variant === 1 ? "invite" : variant === 2 ? "login" : "workspace"
  return (
    <FormView
      mode={mode}
      initialData={sampleData}
      onNotice={onNotice}
    />
  )
}
`,co=`"use client"

/** Keep AuthExample.tsx, InputExampleFrame.tsx, input-example.css and
 * auth-demo.samples.json in the same folder. Install the listed shared UI first.
 * Bring the shared frame TSX and dedicated CSS together. JSON Schema is optional.
 * AuthView delegates authentication to onAction/onResend; it has no fixed API.
 * Only the default Example checks the sample code. Never use it as server verification.
 * Credentials are never persisted, logged or sent through onNotice by this component.
 */
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react"
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { FormFeedback } from "@/components/ui/form-feedback"
import { ContentState } from "@/components/ui/content-state"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/auth-demo.samples.json"

export type AuthMode = "login" | "signup" | "reset" | "verify" | "social"
export type AuthProvider = {
  id: string
  label: string
  symbol?: string
  disabled?: boolean
}
export type AuthFields = {
  name: string
  email: string
  password: string
  code: string
  consent: boolean
}
export type AuthFieldErrors = Partial<Record<keyof AuthFields, string>>
export type AuthAction =
  | { kind: "login"; email: string; password: string }
  | {
      kind: "signup"
      name: string
      email: string
      password: string
      consent: true
    }
  | { kind: "reset"; email: string }
  | { kind: "verify"; code: string }
  | { kind: "social"; providerId: string }
export type AuthRequestContext = { signal: AbortSignal }
export type AuthViewProps = {
  mode: AuthMode
  onAction: (
    action: AuthAction,
    context: AuthRequestContext,
  ) => Promise<void> | void
  onResend?: (context: AuthRequestContext) => Promise<void> | void
  providers?: readonly AuthProvider[]
  onNotice?: (message: string) => void
  disabled?: boolean
  minPasswordLength?: number
  resendCooldownSeconds?: number
  consentLabel?: ReactNode
  verificationHint?: string
  /** Only the sample wrapper enables demo copy and turns off credential autofill. */
  demoMode?: boolean
}

/** Opt in to displaying a user-safe message; ordinary server exceptions stay generic. */
export class AuthActionError extends Error {
  readonly fieldErrors: AuthFieldErrors
  constructor(message: string, fieldErrors: AuthFieldErrors = {}) {
    super(message)
    this.name = "AuthActionError"
    this.fieldErrors = fieldErrors
  }
}
const emptyFields = (): AuthFields => ({
  name: "",
  email: "",
  password: "",
  code: "",
  consent: false,
})
const fieldNames = (mode: AuthMode): (keyof AuthFields)[] =>
  mode === "signup"
    ? ["name", "email", "password", "consent"]
    : mode === "login"
      ? ["email", "password"]
      : mode === "reset"
        ? ["email"]
        : mode === "verify"
          ? ["code"]
          : []
const passwordMinimum = (value: number) =>
  Number.isFinite(value) ? Math.max(8, Math.min(128, Math.trunc(value))) : 8
export function validateAuthFields(
  mode: AuthMode,
  fields: AuthFields,
  minPasswordLength = 8,
): AuthFieldErrors {
  const errors: AuthFieldErrors = {}
  if (mode === "signup" && !fields.name.trim())
    errors.name = "Enter a name."
  if (mode === "signup" && fields.name.trim().length > 80)
    errors.name = "Keep the name within 80 characters."
  if (
    ["login", "signup", "reset"].includes(mode) &&
    (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(fields.email.trim()) ||
      fields.email.trim().length > 254)
  )
    errors.email = "Enter a valid email address."
  if (["login", "signup"].includes(mode)) {
    if (mode === "login" && !fields.password)
      errors.password = "Enter your password."
    else if (
      mode === "signup" &&
      fields.password.length < passwordMinimum(minPasswordLength)
    )
      errors.password = \`the password \${passwordMinimum(minPasswordLength)}characters or more required.\`
    if (fields.password.length > 128)
      errors.password = "Keep the password within 128 characters."
  }
  if (mode === "signup" && !fields.consent)
    errors.consent = "Please agree to the usage notice."
  if (mode === "verify" && !/^\\d{6}$/.test(fields.code))
    errors.code = "Enter the six-digit verification code."
  return errors
}

const titles: Record<AuthMode, string> = {
  login: "Welcome back.",
  signup: "The start of new possibilities.",
  reset: "A way to start again.",
  verify: "One more layer of protection.",
  social: "Continue easily with a familiar account.",
}
const descriptions: Record<AuthMode, string> = {
  login: "Enter your email and password.",
  signup: "Review the input and consent required for signup.",
  reset: "Request password-reset instructions.",
  verify: "Enter the six-character verification code you received.",
  social: "Choose a login provider.",
}
const buttons: Record<AuthMode, string> = {
  login: "Sign in",
  signup: "Sign up",
  reset: "Request reset instructions",
  verify: "View code",
  social: "Login integration",
}
const completed: Record<AuthMode, string> = {
  login: "Login request complete",
  signup: "Signup request complete",
  reset: "Confirm reset request",
  verify: "Authentication request complete",
  social: "Login integration request complete",
}

export function AuthView(props: AuthViewProps) {
  // Changing modes remounts the screen before paint and aborts the old request.
  return (
    <AuthScreen
      key={props.mode}
      {...props}
    />
  )
}
function AuthScreen({
  mode,
  onAction,
  onResend,
  providers = [],
  onNotice,
  disabled = false,
  minPasswordLength = 8,
  resendCooldownSeconds = 30,
  consentLabel,
  verificationHint,
  demoMode = false,
}: AuthViewProps) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    providerList = useRef<HTMLDivElement>(null),
    failure = useRef<HTMLDivElement>(null),
    success = useRef<HTMLHeadingElement>(null)
  const [fields, setFields] = useState(emptyFields),
    [errors, setErrors] = useState<AuthFieldErrors>({}),
    [requestError, setRequestError] = useState("")
  const [busy, setBusy] = useState(false),
    [done, setDone] = useState(false),
    [show, setShow] = useState(false),
    [message, setMessage] = useState("")
  const [acceptedProvider, setAcceptedProvider] = useState("")
  const [focusTarget, setFocusTarget] = useState<
    "fields" | "feedback" | "code" | "start" | null
  >(null)
  const [resendUntil, setResendUntil] = useState(0),
    [remaining, setRemaining] = useState(0)
  const locked = useRef(false),
    mounted = useRef(false),
    generation = useRef(0),
    controller = useRef<AbortController | null>(null)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      generation.current++
      controller.current?.abort()
    }
  }, [])
  useEffect(() => {
    if (!resendUntil) return
    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((resendUntil - Date.now()) / 1000))
      setRemaining(next)
      if (next === 0) window.clearInterval(timer)
    }, 250)
    return () => window.clearInterval(timer)
  }, [resendUntil])
  useEffect(() => {
    if (done) {
      const frame = requestAnimationFrame(() => success.current?.focus())
      return () => cancelAnimationFrame(frame)
    }
  }, [done])
  useEffect(() => {
    if (busy || !focusTarget) return
    const target =
      focusTarget === "fields"
        ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
        : focusTarget === "feedback"
          ? failure.current
          : focusTarget === "code"
            ? document.getElementById(id + "-code")
            : (form.current?.querySelector<HTMLInputElement>("input") ??
              providerList.current?.querySelector<HTMLButtonElement>(
                "button:not(:disabled)",
              ) ??
              providerList.current)
    target?.focus()
    setFocusTarget(null)
  }, [busy, focusTarget, id])
  function focusInvalid() {
    setFocusTarget("fields")
  }
  function update<K extends keyof AuthFields>(key: K, value: AuthFields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setRequestError("")
    setMessage("")
  }
  function notice(text: string) {
    try {
      onNotice?.(text)
    } catch {
      /* Notification observers cannot change an accepted authentication result. */
    }
  }
  async function run(action: AuthAction | "resend") {
    if (
      locked.current ||
      disabled ||
      !mounted.current ||
      (action === "resend" && (!onResend || Date.now() < resendUntil))
    )
      return
    const token = ++generation.current,
      abort = new AbortController()
    controller.current = abort
    locked.current = true
    setBusy(true)
    setRequestError("")
    setMessage("")
    setShow(false)
    setFocusTarget(null)
    try {
      if (action === "resend") await onResend!({ signal: abort.signal })
      else await onAction(action, { signal: abort.signal })
      if (
        !mounted.current ||
        abort.signal.aborted ||
        token !== generation.current
      )
        return
      if (action === "resend") {
        const seconds = Number.isFinite(resendCooldownSeconds)
          ? Math.max(0, Math.min(3600, Math.trunc(resendCooldownSeconds)))
          : 30
        setResendUntil(Date.now() + seconds * 1000)
        setRemaining(seconds)
        setFields((current) => ({ ...current, code: "" }))
        setErrors({})
        const text = demoMode
          ? "Check the example code again. No SMS or email is sent."
          : "New verification code requested."
        setMessage(text)
        notice(text)
        setFocusTarget("code")
      } else {
        setAcceptedProvider(
          action.kind === "social"
            ? (providerOptions.find(
                (provider) => provider.id === action.providerId,
              )?.label ?? action.providerId)
            : "",
        )
        setFields(emptyFields())
        setErrors({})
        setDone(true)
        notice(
          demoMode
            ? "Authentication preview complete. No real authentication was performed."
            : completed[mode],
        )
      }
    } catch (cause) {
      if (
        !mounted.current ||
        abort.signal.aborted ||
        token !== generation.current
      )
        return
      const safe = cause instanceof AuthActionError
      const next: AuthFieldErrors = {}
      if (safe)
        for (const key of fieldNames(mode)) {
          const text = cause.fieldErrors[key]
          if (typeof text === "string" && text.trim()) next[key] = text
        }
      setErrors(next)
      setRequestError(
        safe && cause.message.trim()
          ? cause.message
          : "Could not complete the request. Please try again shortly.",
      )
      if (Object.keys(next).length) focusInvalid()
      else setFocusTarget("feedback")
    } finally {
      if (mounted.current && token === generation.current) {
        locked.current = false
        controller.current = null
        setBusy(false)
      }
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (locked.current || disabled) return
    const next = validateAuthFields(mode, fields, minPasswordLength)
    setErrors(next)
    setRequestError("")
    setMessage("")
    if (Object.keys(next).length) {
      focusInvalid()
      return
    }
    const email = fields.email.trim()
    if (mode === "login")
      void run({ kind: "login", email, password: fields.password })
    if (mode === "signup")
      void run({
        kind: "signup",
        name: fields.name.trim(),
        email,
        password: fields.password,
        consent: true,
      })
    if (mode === "reset") void run({ kind: "reset", email })
    if (mode === "verify") void run({ kind: "verify", code: fields.code })
  }
  const control = (key: keyof AuthFields) => ({
    id: id + "-" + key,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? id + "-" + key + "-error" : undefined,
  })
  const providerOptions = [
    ...new Map(
      providers
        .filter((provider) => provider.id)
        .map((provider) => [provider.id, provider]),
    ).values(),
  ]
  return (
    <InputExampleFrame
      title={titles[mode]}
      description={
        mode === "verify"
          ? (verificationHint ?? descriptions.verify)
          : descriptions[mode]
      }
      icon={
        mode === "verify" || mode === "social" ? (
          <ShieldCheck aria-hidden="true" />
        ) : mode === "reset" ? (
          <KeyRound aria-hidden="true" />
        ) : (
          <Mail aria-hidden="true" />
        )
      }
    >
      {done ? (
        <div className="auth-completion">
          <div className="auth-completion-icon">
            <Check
              size={30}
              aria-hidden="true"
            />
          </div>
          <h4
            tabIndex={-1}
            ref={success}
          >
            {demoMode ? buttons[mode] + " Preview complete" : completed[mode]}
          </h4>
          {mode === "social" && (
            <strong className="auth-accepted-provider">
              {acceptedProvider}
            </strong>
          )}
          <p>
            {demoMode
              ? "Screen flow checked only. No real authentication, account creation, or email delivery."
              : mode === "reset"
                ? "If an account is registered, instructions will be sent."
                : "Request processed. Connect the next screen in your service."}
          </p>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() => {
              setDone(false)
              setErrors({})
              setRequestError("")
              setFocusTarget("start")
            }}
          >
            {demoMode ? "Try again" : "Enter again"}
          </Button>
        </div>
      ) : mode === "social" ? (
        <div
          className="auth-provider-list"
          ref={providerList}
          tabIndex={-1}
        >
          {providerOptions.length ? (
            providerOptions.map((provider) => (
              <Button
                type="button"
                variant="outline"
                key={provider.id}
                disabled={disabled || busy || provider.disabled}
                onClick={() =>
                  void run({ kind: "social", providerId: provider.id })
                }
              >
                <span
                  className="auth-provider-symbol"
                  aria-hidden="true"
                >
                  {provider.symbol ?? Array.from(provider.label)[0]}
                </span>
                <span>{provider.label}to continue</span>
                <ArrowRight aria-hidden="true" />
              </Button>
            ))
          ) : (
            <ContentState
              state="empty"
              title="No login methods are available."
              description="Check the service's login-provider configuration."
            />
          )}
        </div>
      ) : (
        <form
          ref={form}
          onSubmit={submit}
          noValidate
          className="auth-form"
        >
          {mode === "signup" && (
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor={id + "-name"}>Name</FieldLabel>
              <Input
                {...control("name")}
                value={fields.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Example: Jiwoo Kim"
                autoComplete={demoMode ? "off" : "name"}
                maxLength={80}
                disabled={disabled || busy}
              />
              {errors.name && (
                <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
              )}
            </Field>
          )}
          {["login", "signup", "reset"].includes(mode) && (
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor={id + "-email"}>Email</FieldLabel>
              <Input
                {...control("email")}
                type="email"
                value={fields.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete={
                  demoMode ? "off" : mode === "login" ? "username" : "email"
                }
                placeholder="demo@example.com"
                maxLength={254}
                disabled={disabled || busy}
              />
              {errors.email && (
                <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
              )}
            </Field>
          )}
          {["login", "signup"].includes(mode) && (
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor={id + "-password"}>
                {demoMode ? "Example password" : "Password"}
              </FieldLabel>
              <InputGroup
                onBlur={(event) => {
                  if (
                    !(event.relatedTarget instanceof Node) ||
                    !event.currentTarget.contains(event.relatedTarget)
                  )
                    setShow(false)
                }}
              >
                <InputGroupInput
                  {...control("password")}
                  type={show ? "text" : "password"}
                  value={fields.password}
                  onChange={(e) => update("password", e.target.value)}
                  autoComplete={
                    demoMode
                      ? "off"
                      : mode === "signup"
                        ? "new-password"
                        : "current-password"
                  }
                  maxLength={128}
                  disabled={disabled || busy}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon"
                    aria-label={show ? "Hide password" : "Show password"}
                    aria-pressed={show}
                    disabled={disabled || busy}
                    onClick={() => setShow((value) => !value)}
                  >
                    {show ? (
                      <EyeOff aria-hidden="true" />
                    ) : (
                      <Eye aria-hidden="true" />
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {errors.password && (
                <FieldError id={id + "-password-error"}>
                  {errors.password}
                </FieldError>
              )}
              {mode === "signup" && (
                <FieldDescription>
                  Password {passwordMinimum(minPasswordLength)}–128 characters · Final policy is enforced by the authentication service.
                </FieldDescription>
              )}
            </Field>
          )}
          {mode === "verify" && (
            <Field data-invalid={!!errors.code}>
              <FieldLabel htmlFor={id + "-code"}>Six-digit verification code</FieldLabel>
              <Input
                {...control("code")}
                inputMode="numeric"
                className="auth-code-input"
                maxLength={6}
                placeholder="000000"
                value={fields.code}
                onChange={(e) =>
                  update(
                    "code",
                    e.target.value
                      .normalize("NFKC")
                      .replace(/\\D/g, "")
                      .slice(0, 6),
                  )
                }
                onPaste={(event) => {
                  event.preventDefault()
                  update(
                    "code",
                    event.clipboardData
                      .getData("text")
                      .normalize("NFKC")
                      .replace(/\\D/g, "")
                      .slice(0, 6),
                  )
                }}
                autoComplete={demoMode ? "off" : "one-time-code"}
                disabled={disabled || busy}
              />
              {errors.code && (
                <FieldError id={id + "-code-error"}>{errors.code}</FieldError>
              )}
            </Field>
          )}
          {mode === "signup" && (
            <Field data-invalid={!!errors.consent}>
              <div className="auth-consent">
                <Checkbox
                  {...control("consent")}
                  checked={fields.consent}
                  onCheckedChange={(value) => update("consent", value === true)}
                  disabled={disabled || busy}
                />
                <FieldLabel htmlFor={id + "-consent"}>
                  {consentLabel ??
                    (demoMode
                      ? "I have read the demo usage notice."
                      : "I agree to the terms and privacy notice.")}
                </FieldLabel>
              </div>
              {errors.consent && (
                <FieldError id={id + "-consent-error"}>
                  {errors.consent}
                </FieldError>
              )}
            </Field>
          )}
          <Button
            className="auth-submit"
            type="submit"
            disabled={disabled || busy}
            aria-busy={busy}
          >
            {busy ? (
              <Loader2
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : (
              <ArrowRight aria-hidden="true" />
            )}
            {busy ? "Processing…" : buttons[mode] + (demoMode ? " Preview" : "")}
          </Button>
          {mode === "verify" && onResend && (
            <Button
              type="button"
              variant="ghost"
              disabled={disabled || busy || remaining > 0}
              onClick={() => void run("resend")}
            >
              {remaining > 0
                ? \`\${remaining}seconds until resend\`
                : demoMode
                  ? "Review code again"
                  : "Request another verification code"}
            </Button>
          )}
        </form>
      )}
      {(busy || requestError || message) && (
        <div
          className="auth-feedback"
          ref={failure}
          tabIndex={-1}
        >
          {busy && (
            <FormFeedback
              tone="info"
              title="Processing. Please wait."
            />
          )}
          {requestError && (
            <FormFeedback
              tone="error"
              title={requestError}
            >
              Input is preserved. Review it, then try again.
            </FormFeedback>
          )}
          {message && (
            <FormFeedback
              tone="success"
              title={message}
            />
          )}
        </div>
      )}
      <InputExampleNote>
        {demoMode
          ? "No real authentication, account creation, or email delivery. Use sample information."
          : "Service callbacks handle authentication, authorization, email delivery, and external login integration."}
      </InputExampleNote>
    </InputExampleFrame>
  )
}

const modes: AuthMode[] = ["login", "signup", "reset", "verify", "social"]
export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  // Memory demo only. A service renders AuthView with its own callbacks instead.
  function demoAction(action: AuthAction) {
    if (
      action.kind === "verify" &&
      action.code !== sampleData.demoVerificationCode
    )
      throw new AuthActionError("The example verification code does not match.", {
        code: "Enter the example code shown on screen.",
      })
  }
  return (
    <AuthView
      key={variant}
      mode={modes[variant] ?? "login"}
      providers={sampleData.providers}
      demoMode
      onAction={demoAction}
      onResend={() => {}}
      resendCooldownSeconds={0}
      onNotice={onNotice}
      verificationHint={\`Example verification code \${sampleData.demoVerificationCode}enter it.\`}
    />
  )
}
`,lo=`"use client"

/** Keep SelectionExample.tsx, InputExampleFrame.tsx, input-example.css and
 * selection-demo.samples.json in the same folder. Install the listed UI first.
 * Bring the shared frame TSX and dedicated CSS together. JSON Schema is optional.
 * SelectionView accepts host options and controlled value/onValueChange.
 * The default Example is a memory demo; persistence/authentication belong to the host.
 */
import { useCallback, useId, useState } from "react"
import { ListFilter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/selection-demo.samples.json"

export type SelectionProject = {
  id: string
  name: string
  detail: string
  disabled?: boolean
}
export type SelectionViewProps = {
  variant: number
  projects: readonly SelectionProject[]
  /** Single modes use at most the first ID; multiple mode uses the full array. */
  value: readonly string[]
  onValueChange: (ids: string[]) => void
  onNotice?: (message: string) => void
  disabled?: boolean
  /** Forward signal to fetch; keep selected options in projects to retain labels. */
  loadProjects?: (
    query: string,
    signal: AbortSignal,
  ) => Promise<readonly SelectionProject[]>
}
const asOptions = (projects: readonly SelectionProject[]): SearchOption[] =>
  projects.map((project) => ({
    value: project.id,
    label: project.name,
    description: project.detail,
    keywords: [project.detail],
    disabled: project.disabled,
  }))

export function SelectionView({
  variant,
  projects,
  value,
  onValueChange,
  onNotice,
  disabled = false,
  loadProjects,
}: SelectionViewProps) {
  const id = useId(),
    multiple = variant === 2,
    selected = [...new Set(multiple ? value : value.slice(0, 1))]
  const names = selected.map(
    (key) => projects.find((project) => project.id === key)?.name ?? key,
  )
  function change(ids: string[]) {
    onValueChange(ids)
    if (!multiple && ids.length)
      onNotice?.(
        \`\${projects.find((project) => project.id === ids[0])?.name ?? ids[0]} Project selected.\`,
      )
  }
  // Keep the loader identity stable so a rerender does not restart an open search.
  // The host should also memoize loadProjects with useCallback.
  const loader = useProjectLoader(loadProjects)
  return (
    <InputExampleFrame
      title={
        [
          "A simple start with one choice.",
          "Find a name and select it quickly.",
          "Gather projects to review together.",
          "A graceful experience even without results.",
        ][variant] ?? "Choose a project."
      }
      description={
        [
          "Try opening the basic select, navigating by keyboard, and clearing its value.",
          "Search by project name or team name.",
          "Select multiple items, then remove an individual tag.",
          "Clear or change the search text to see the list again.",
        ][variant] ?? ""
      }
      icon={<ListFilter aria-hidden="true" />}
    >
      <Field className="input-example-field">
        <FieldLabel htmlFor={id}>
          Project
          {multiple && (
            <span className="input-example-hint">Multiple selections allowed</span>
          )}
        </FieldLabel>
        {variant === 0 ? (
          <Select
            value={selected[0] ?? ""}
            onValueChange={(key) => change([key])}
            disabled={disabled}
          >
            <SelectTrigger
              id={id}
              aria-describedby={id + "-hint"}
            >
              <SelectValue placeholder="Choose a project" />
            </SelectTrigger>
            <SelectContent>
              {projects
                .filter((project) => project.id !== "")
                .map((project) => (
                  <SelectItem
                    key={project.id}
                    value={project.id}
                    disabled={project.disabled}
                  >
                    {project.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        ) : multiple ? (
          <SearchSelect
            id={id}
            label="Project"
            multiple
            value={selected}
            onValueChange={change}
            options={asOptions(projects)}
            loadOptions={loader}
            disabled={disabled}
            aria-describedby={id + "-hint"}
            placeholder="Search for a project"
          />
        ) : (
          <SearchSelect
            id={id}
            label="Project"
            value={selected[0] ?? null}
            onValueChange={(key) => change(key === null ? [] : [key])}
            options={asOptions(projects)}
            loadOptions={loader}
            initialQuery={variant === 3 ? "Missing project" : ""}
            disabled={disabled}
            aria-describedby={id + "-hint"}
            placeholder="Search for a project"
          />
        )}
        <FieldDescription id={id + "-hint"}>
          {projects.length
            ? "Explore the options by project or team name."
            : "No projects are available for selection."}
        </FieldDescription>
      </Field>
      {multiple && selected.length > 0 && (
        <div className="input-example-tags">
          {selected.map((key, index) => (
            <span key={key}>
              {names[index]}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={disabled}
                aria-label={\`\${names[index]} Deselect\`}
                onClick={() => change(selected.filter((item) => item !== key))}
              >
                <X aria-hidden="true" />
              </Button>
            </span>
          ))}
        </div>
      )}
      <div
        className="input-example-result"
        role="status"
      >
        <span>Selected project</span>
        <strong>{names.join(", ") || "Nothing selected yet."}</strong>
      </div>
      {variant === 0 && (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || !selected.length}
          onClick={() => change([])}
        >
          Deselect
        </Button>
      )}
      <InputExampleNote>
        The default example searches sample JSON in the browser. Connect real lists, search APIs, and selected values in your application.
      </InputExampleNote>
    </InputExampleFrame>
  )
}

function useProjectLoader(loadProjects: SelectionViewProps["loadProjects"]) {
  const loader = useCallback(
    async (query: string, signal: AbortSignal) =>
      asOptions(await loadProjects!(query, signal)),
    [loadProjects],
  )
  return loadProjects ? loader : undefined
}

export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  const [value, setValue] = useState<string[]>([])
  return (
    <SelectionView
      variant={variant}
      projects={sampleData.projects}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
`,uo=`"use client"

/** Keep DateExample.tsx, InputExampleFrame.tsx, input-example.css and
 * date-demo.samples.json in the same folder. Install the listed UI first.
 * Bring the shared frame TSX and dedicated CSS together. JSON Schema is optional.
 * DateView uses local YYYY-MM-DD strings; never serialize dates with toISOString().
 * Pass referenceDate from the host's business timezone. The demo date is fixed.
 */
import { useEffect, useId, useState } from "react"
import { format, subDays, differenceInCalendarDays } from "date-fns"
import { enUS as ko } from "date-fns/locale"
import type { DateRange } from "react-day-picker"
import { CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { FormFeedback } from "@/components/ui/form-feedback"
import { InputExampleFrame, InputExampleNote } from "./InputExampleFrame"
import sampleData from "@/sample-data/previews/date-demo.samples.json"

export type DateSelection = { from: string | null; to: string | null }
export type DateViewProps = {
  variant: number
  referenceDate: string
  value: DateSelection
  onValueChange: (value: DateSelection) => void
  onNotice?: (message: string) => void
  disabled?: boolean
}
/** Strict date-only parsing in local time, including leap years and years 0001–0099. */
export function parseLocalDate(value: string | null): Date | undefined {
  if (!value || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return undefined
  const [year, month, day] = value.split("-").map(Number),
    date = new Date(0)
  if (year < 1) return undefined
  date.setHours(0, 0, 0, 0)
  date.setFullYear(year, month - 1, day)
  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : undefined
}
const serialize = (date?: Date) => (date ? format(date, "yyyy-MM-dd") : null)
const dateText = (date?: Date) =>
  date ? format(date, "yyyy.MM.dd", { locale: ko }) : "Not selected"
const labels = {
  labelPrevious: () => "Previous month",
  labelNext: () => "Next month",
  labelDayButton: (
    date: Date,
    modifiers: { today?: boolean; selected?: boolean },
  ) =>
    \`\${format(date, "EEEE, MMMM d, yyyy", { locale: ko })}\${modifiers.today ? ", reference date" : ""}\${modifiers.selected ? ", selected" : ""}\`,
}

export function DateView({
  variant,
  referenceDate,
  value,
  onValueChange,
  onNotice,
  disabled = false,
}: DateViewProps) {
  const id = useId(),
    reference = parseLocalDate(referenceDate),
    from = parseLocalDate(value.from),
    to = parseLocalDate(value.to)
  const [open, setOpen] = useState(false),
    [month, setMonth] = useState<Date | undefined>(() => from ?? reference)
  useEffect(() => {
    if (disabled || !parseLocalDate(referenceDate)) setOpen(false)
  }, [disabled, referenceDate])
  const rangeMode = variant === 1 || variant === 3
  const invalid =
    !reference ||
    (value.from !== null && !from) ||
    (value.to !== null && !to) ||
    !!(rangeMode && to && (!from || to < from)) ||
    !!(!rangeMode && value.to !== null) ||
    !!(
      variant === 2 &&
      from &&
      reference &&
      (from < reference || [0, 6].includes(from.getDay()))
    )
  const selectedFrom = invalid ? undefined : from,
    selectedTo = invalid ? undefined : to
  const range: DateRange | undefined = selectedFrom
    ? { from: selectedFrom, to: selectedTo }
    : undefined
  const selection = rangeMode
    ? selectedFrom
      ? \`\${dateText(selectedFrom)} → \${selectedTo ? dateText(selectedTo) : "Choose end date"}\`
      : "Choose a period"
    : selectedFrom
      ? dateText(selectedFrom)
      : "Choose a date"
  function change(next: DateSelection) {
    if (!disabled && reference) onValueChange(next)
  }
  const common = {
    month,
    onMonthChange: setMonth,
    locale: ko,
    labels,
    today: reference,
    numberOfMonths: 1,
    className: "input-example-calendar",
    autoFocus: open,
    disabled: disabled || !reference,
  }
  const calendar = rangeMode ? (
    <Calendar
      {...common}
      mode="range"
      selected={range}
      onSelect={(next) =>
        change({ from: serialize(next?.from), to: serialize(next?.to) })
      }
    />
  ) : (
    <Calendar
      {...common}
      mode="single"
      selected={selectedFrom}
      onSelect={(next) => change({ from: serialize(next), to: null })}
      disabled={
        disabled || !reference
          ? true
          : variant === 2
            ? [{ before: reference }, { dayOfWeek: [0, 6] }]
            : undefined
      }
    />
  )
  function preset(days: number) {
    if (!reference || disabled) return
    const start = subDays(reference, days - 1)
    change({ from: serialize(start), to: serialize(reference) })
    setMonth(start)
    onNotice?.(\`Recent period through the reference date: \${days}days selected.\`)
  }
  return (
    <InputExampleFrame
      title={
        [
          "Add dates to your plans.",
          "The beginning and end at a glance.",
          "Make available dates clear.",
          "Frequent periods, one click away.",
        ][variant] ?? "Choose a date."
      }
      description={
        [
          "Try selecting and clearing a date.",
          "Select a start date, then an end date. Same-day ranges are allowed.",
          "Dates before the reference date and weekends cannot be selected.",
          "Select a quick range, then adjust individual dates in the calendar.",
        ][variant] ?? ""
      }
      icon={<CalendarDays aria-hidden="true" />}
    >
      <p className="input-example-reference">Reference date · {dateText(reference)}</p>
      {variant === 3 && (
        <div className="input-example-presets">
          {[7, 30, 90].map((days) => (
            <Button
              type="button"
              key={days}
              variant="outline"
              disabled={disabled || !reference}
              onClick={() => preset(days)}
            >
              Recent {days} day
            </Button>
          ))}
        </div>
      )}
      {variant === 0 ? (
        <div className="input-example-inline-calendar">{calendar}</div>
      ) : (
        <Popover
          open={open && !disabled}
          onOpenChange={(next) => {
            setOpen(next)
            if (next) setMonth(selectedFrom ?? reference)
          }}
        >
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="input-example-date-trigger"
              aria-label={
                (rangeMode ? "Select period: " : "Selected date: ") + selection
              }
              aria-describedby={id + "-result"}
              disabled={disabled || !reference}
            >
              <CalendarDays aria-hidden="true" />
              <span>{selection}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="center"
            className="sul-input-example-popup input-example-date-popup"
            aria-label="Date calendar"
          >
            {calendar}
            <div className="input-example-calendar-footer">
              <Button
                type="button"
                onClick={() => setOpen(false)}
              >
                Selection complete
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      )}
      {variant === 2 && (
        <p className="input-example-reference">
          Weekdays only · {dateText(reference)} after
        </p>
      )}
      {invalid && (
        <div className="input-example-validation">
          <FormFeedback
            tone="error"
            title="Check the date value."
          >
            Reference and selected dates must be valid YYYY-MM-DD values. Check the end date and selection restrictions.
          </FormFeedback>
        </div>
      )}
      <div
        id={id + "-result"}
        className="input-example-result"
        role="status"
      >
        <span>{rangeMode ? "Selected period" : "Selected date"}</span>
        <strong>{selection}</strong>
        {range?.from && range.to && (
          <small>
            Total {differenceInCalendarDays(range.to, range.from) + 1} day
          </small>
        )}
      </div>
      <Button
        type="button"
        variant="outline"
        disabled={
          disabled || !reference || (value.from === null && value.to === null)
        }
        onClick={() => {
          change({ from: null, to: null })
          setMonth(reference)
        }}
      >
        Reset date
      </Button>
      <InputExampleNote>
        The example uses a fixed reference date from JSON. Connect your service's date, time zone, and selected value. No event is saved to a server.
      </InputExampleNote>
    </InputExampleFrame>
  )
}

export default function Example({
  variant = 0,
  onNotice,
}: {
  variant?: number
  onNotice?: (message: string) => void
}) {
  const [value, setValue] = useState<DateSelection>({ from: null, to: null })
  return (
    <DateView
      variant={variant}
      referenceDate={sampleData.referenceDate}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
`,es=`"use client"

/** Includes the shared frame TSX and dedicated CSS.
 * Keep the selected entry TSX, shared logic, this file, input-example.css, and sample JSON together.
 * This frame imports its CSS. The full site's styles and internal demos are unnecessary.
 */
import type { ReactNode } from "react"
import "./input-example.css"

export function InputExampleFrame({
  title,
  description,
  icon,
  children,
}: {
  title: string
  description: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="sul-input-example">
      <header className="input-example-heading">
        <div className="input-example-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="input-example-content">{children}</div>
    </section>
  )
}
export function InputExampleNote({ children }: { children: ReactNode }) {
  return <p className="input-example-note">{children}</p>
}
`,ts=`/* Required accompanying styles: imported by InputExampleFrame.tsx.
   The full site's CSS is unnecessary. Popups also use dedicated scoped styles. */
.sul-input-example {
  width: 100%;
  max-width: var(--space-430);
  min-width: 0;
  margin: 0 auto;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--card);
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--font-14);
  line-height: 1.7;
  container-type: inline-size;
  container-name: sul-input;
}

.sul-input-example *,
.sul-input-example-popup *,
.sul-input-example *::before,
.sul-input-example *::after {
  box-sizing: border-box;
}

.sul-input-example .input-example-heading {
  padding: var(--space-26) var(--space-26) var(--space-18);
}

.sul-input-example .input-example-heading h3 {
  margin: var(--space-15) 0 var(--space-9);
  font-size: var(--font-22);
  font-weight: 600;
  line-height: 1.45;
  letter-spacing: calc(var(--font-0_9) * -1);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-heading p {
  margin: 0;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.85;
}

.sul-input-example .input-example-icon {
  display: grid;
  place-items: center;
  width: var(--space-37);
  height: calc(var(--theme-control-height) * 37 / 36);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
}

.sul-input-example .input-example-icon svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-input-example .input-example-content {
  min-width: 0;
  padding: 0 var(--space-26) var(--space-12);
}

.sul-input-example [data-slot="button"],
.sul-input-example [data-slot="select-trigger"] {
  height: auto;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
  white-space: normal;
  overflow-wrap: anywhere;
}

.sul-input-example [data-slot="select-trigger"] {
  width: 100%;
}

.sul-input-example .input-example-field {
  gap: var(--space-9);
  margin: var(--space-6) 0 var(--space-18);
}

.sul-input-example .input-example-hint {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--font-12);
  font-weight: 400;
}

.sul-input-example .input-example-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  margin: var(--space-14) 0;
}

.sul-input-example .input-example-tags > span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  max-width: 100%;
  padding-left: var(--space-10);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--secondary);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-tags button {
  flex-shrink: 0;
  min-width: var(--space-44);
}

.sul-input-example .input-example-result {
  display: flex;
  flex-direction: column;
  gap: var(--space-7);
  margin: var(--space-18) 0 var(--space-14);
  padding: var(--space-14);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  background: var(--muted);
  overflow-wrap: anywhere;
}

.sul-input-example .input-example-result > span,
.sul-input-example .input-example-result small,
.sul-input-example .input-example-reference {
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-input-example .input-example-result > strong {
  font-weight: 500;
}

.sul-input-example .input-example-reference {
  margin: 0 0 var(--space-13);
}

.sul-input-example .input-example-note {
  margin: var(--space-20) 0 0;
  padding: var(--space-13) 0 var(--space-2);
  border-top: var(--theme-border-width) solid var(--border);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .input-example-presets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
  margin-bottom: var(--space-13);
}

.sul-input-example .input-example-date-trigger {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin: var(--space-6) 0 var(--space-13);
  text-align: start;
}

.sul-input-example .input-example-date-trigger > svg {
  flex-shrink: 0;
}

.sul-input-example .input-example-inline-calendar {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
}

.sul-input-example .input-example-calendar,
.sul-input-example-popup .input-example-calendar {
  width: 100%;
  min-width: 0;
  --cell-size: var(--space-36);
  padding: var(--space-10);
  font-size: var(--font-14);
}

.sul-input-example .input-example-calendar [data-slot="button"] {
  min-height: var(--cell-size);
  height: var(--cell-size);
}

.sul-input-example-popup.input-example-date-popup {
  width: var(--space-294);
  max-width: calc(100vw - var(--space-24));
  padding: 0;
  color: var(--popover-foreground);
  font-family: inherit;
  font-size: var(--font-14);
}

.sul-input-example-popup .input-example-calendar-footer {
  display: flex;
  justify-content: flex-end;
  padding: var(--space-10) var(--space-12);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-input-example-popup .input-example-calendar-footer button {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-input-example .input-example-validation {
  margin-block: var(--space-16);
}

@container sul-input (max-width: 420px) {
  .sul-input-example .input-example-heading {
    padding: var(--space-22) var(--space-20) var(--space-18);
  }

  .sul-input-example .input-example-content {
    padding-inline: var(--space-20);
  }
}

@container sul-input (max-width: 300px) {
  .sul-input-example .input-example-calendar {
    --cell-size: var(--space-26);
    padding: var(--space-4);
  }
}

/* AuthExample uses the same input frame. These rules affect auth classes only. */
.sul-input-example .auth-form {
  display: grid;
  gap: var(--space-20);
  min-width: 0;
}

.sul-input-example .auth-form [data-slot="field"] {
  min-width: 0;
  gap: var(--space-8);
}

.sul-input-example .auth-form [data-slot="input"],
.sul-input-example .auth-form [data-slot="input-group-control"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-16);
}

.sul-input-example .auth-form [data-slot="input-group"] {
  flex-wrap: nowrap;
  min-height: calc(var(--theme-control-height) * 46 / 36);
}

.sul-input-example .auth-form [data-slot="input-group-button"] {
  width: calc(var(--theme-control-height) * 44 / 36);
  height: calc(var(--theme-control-height) * 44 / 36);
  flex-shrink: 0;
}

.sul-input-example .auth-form [data-slot="field-error"],
.sul-input-example .auth-form [data-slot="field-description"] {
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .auth-submit {
  width: 100%;
}

.sul-input-example .auth-consent {
  display: flex;
  align-items: flex-start;
  gap: var(--space-10);
}

.sul-input-example .auth-consent [data-slot="checkbox"] {
  flex-shrink: 0;
  margin-top: var(--space-5);
}

.sul-input-example .auth-consent [data-slot="field-label"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  align-items: flex-start;
  padding-block: var(--space-2);
  line-height: 1.8;
}

.sul-input-example .auth-form .auth-code-input {
  text-align: center;
  letter-spacing: 0.25em;
  font-size: var(--font-22);
  font-variant-numeric: tabular-nums;
}

.sul-input-example .auth-feedback {
  min-width: 0;
  margin-top: var(--space-20);
}

.sul-input-example .auth-feedback:focus-visible,
.sul-input-example .auth-completion h4:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}

.sul-input-example .auth-provider-list {
  display: grid;
  gap: var(--space-12);
}

.sul-input-example .auth-provider-list > button {
  width: 100%;
  min-width: 0;
  justify-content: flex-start;
  gap: var(--space-12);
  text-align: start;
}

.sul-input-example .auth-provider-list > button > span:nth-child(2) {
  min-width: 0;
  flex: 1;
  overflow-wrap: anywhere;
}

.sul-input-example .auth-provider-symbol {
  display: grid;
  place-items: center;
  width: var(--space-24);
  flex-shrink: 0;
  font-size: var(--font-18);
  font-weight: 600;
}

.sul-input-example .auth-completion {
  padding-block: var(--space-16) var(--space-10);
  text-align: center;
}

.sul-input-example .auth-completion-icon {
  display: grid;
  place-items: center;
  width: var(--space-68);
  height: var(--space-68);
  margin: 0 auto var(--space-24);
  border: var(--theme-border-width) solid var(--border);
  border-radius: 50%;
  background: var(--muted);
  color: var(--foreground);
}

.sul-input-example .auth-completion h4 {
  margin: 0 0 var(--space-12);
  font-size: var(--font-19);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.sul-input-example .auth-completion p {
  margin: 0 0 var(--space-24);
  color: var(--muted-foreground);
  font-size: var(--font-12);
  line-height: 1.8;
}

.sul-input-example .auth-accepted-provider {
  display: block;
  margin-block: var(--space-12);
  overflow-wrap: anywhere;
}

/* Apply the form only inside the existing shared frame. */
.sul-input-example .business-form {
  display: grid;
  min-width: 0;
  gap: var(--space-20);
}

.sul-input-example .business-form [data-slot="input"],
.sul-input-example .business-form [data-slot="input-group"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

.sul-input-example
  .business-form
  [data-slot="input-group"]
  [data-slot="input"] {
  min-height: calc(var(--theme-control-height) * 42 / 36);
}

.sul-input-example .business-form [data-slot="input-group-button"] {
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-input-example .business-form-switch {
  display: flex;
  width: 100%;
  min-height: calc(var(--theme-control-height) * 44 / 36);
  justify-content: space-between;
  gap: var(--space-16);
}

.sul-input-example .business-form-submit {
  width: 100%;
}

.sul-input-example .business-form-feedback {
  min-width: 0;
  margin-top: var(--space-20);
}

.sul-input-example .business-form-feedback:focus-visible {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-4);
}
`;function G(e){return e===`forms`||e===`selection`||e===`dates`||e===`auth`}var ns=`"use client"

/**
 * Complete example package: keep SettingsExample.tsx, WorkflowExampleFrame.tsx,
 * workflow-example.css, and settings-demo.samples.json together in one folder.
 * WorkflowExampleFrame imports the scoped CSS. Install the listed shadcn UI first.
 * Keep the shared frame TSX and dedicated CSS together to match the preview's appearance and behavior.
 * SettingsView accepts host data and onSave; this example never owns an API or database.
 */
import { useId, useRef, useState, type FormEvent } from "react"
import {
  Bell,
  Check,
  Monitor,
  Plus,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ContentState } from "@/components/ui/content-state"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  WorkflowExampleFrame,
  WorkflowNote,
  WorkflowSelect,
  WorkflowFeedback,
  useWorkflowAction,
  focusWorkflowError,
} from "./WorkflowExampleFrame"
import sampleData from "@/sample-data/previews/settings-demo.samples.json"

export type SettingsData = typeof sampleData
export type SettingsProfile = SettingsData["initialProfile"]
export type SettingsMember = SettingsData["team"][number]
export type SettingsChange =
  | { kind: "profile"; value: SettingsProfile; original: SettingsProfile }
  | { kind: "notifications"; value: boolean[]; original: boolean[] }
  | {
      kind: "appearance"
      value: { mode: string; density: string }
      original: { mode: string; density: string }
    }
  | { kind: "invite"; value: SettingsMember }
  | { kind: "role"; email: string; role: string; original: SettingsMember }
  | { kind: "remove"; member: SettingsMember }
export type SettingsViewProps = {
  variant: number
  initialData: SettingsData
  onSave?: (change: SettingsChange) => Promise<void> | void
  onNotice?: (message: string) => void
  readOnly?: boolean
}

/** initialData initializes this instance. Change its React key when switching accounts. */
export function SettingsView({
  variant,
  initialData,
  onSave,
  onNotice,
  readOnly = false,
}: SettingsViewProps) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    action = useWorkflowAction()
  const [profile, setProfile] = useState(() =>
    structuredClone(initialData.initialProfile),
  )
  const [baseline, setBaseline] = useState(() =>
    structuredClone(initialData.initialProfile),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notifications, setNotifications] = useState(() =>
    initialData.notificationChannels.map(
      (_, index) => initialData.notifications[index] ?? false,
    ),
  )
  const [notificationBaseline, setNotificationBaseline] = useState(() =>
    initialData.notificationChannels.map(
      (_, index) => initialData.notifications[index] ?? false,
    ),
  )
  const [team, setTeam] = useState(() => structuredClone(initialData.team))
  const [invite, setInvite] = useState(""),
    [inviteError, setInviteError] = useState("")
  const [roleDrafts, setRoleDrafts] = useState<Record<string, string>>({})
  const [role, setRole] = useState(initialData.initialPermissionRole)
  const [appearance, setAppearance] = useState(() =>
    structuredClone(initialData.initialAppearance),
  )
  const [appearanceBaseline, setAppearanceBaseline] = useState(() =>
    structuredClone(initialData.initialAppearance),
  )
  const [pendingRemoval, setPendingRemoval] = useState<SettingsMember | null>(
    null,
  )
  const lastTeamChange = useRef<SettingsChange | null>(null)
  const dirty = JSON.stringify(profile) !== JSON.stringify(baseline),
    locked = readOnly || action.busy
  async function commit(
    change: SettingsChange,
    message: string,
    apply: () => void,
  ) {
    if (readOnly) return false
    const ok = await action.run(
      () => onSave?.(structuredClone(change)),
      message,
    )
    if (ok) {
      apply()
      onNotice?.(message)
    }
    return ok
  }
  async function saveProfile() {
    const value = {
        ...profile,
        name: profile.name.trim(),
        email: profile.email.trim(),
      },
      next: Record<string, string> = {}
    if (!value.name) next.name = "Enter a name."
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email))
      next.email = "Enter a valid email."
    setErrors(next)
    if (Object.keys(next).length) {
      focusWorkflowError(form.current)
      return
    }
    await commit(
      { kind: "profile", value, original: baseline },
      "Profile changes applied.",
      () => {
        setProfile(value)
        setBaseline(value)
      },
    )
  }
  async function saveNotifications() {
    await commit(
      {
        kind: "notifications",
        value: notifications,
        original: notificationBaseline,
      },
      \`\${notifications.filter(Boolean).length} channels are enabled.\`,
      () => setNotificationBaseline([...notifications]),
    )
  }
  async function saveAppearance() {
    await commit(
      { kind: "appearance", value: appearance, original: appearanceBaseline },
      \`\${initialData.modes.find((item) => item.value === appearance.mode)?.label} · \${initialData.densities.find((item) => item.value === appearance.density)?.label} Setup complete\`,
      () => setAppearanceBaseline({ ...appearance }),
    )
  }
  async function changeTeam(change: SettingsChange) {
    if (locked) return
    lastTeamChange.current = change
    const messages = {
      invite:
        "Added the invitation target to the example list. No email is sent.",
      role: "Team-member role updated.",
      remove: "Team member removed from the list.",
    }
    if (
      change.kind !== "invite" &&
      change.kind !== "role" &&
      change.kind !== "remove"
    )
      return
    await commit(change, messages[change.kind], () => {
      if (change.kind === "invite") {
        setTeam((previous) => [...previous, change.value])
        setInvite("")
        setInviteError("")
      }
      if (change.kind === "role") {
        setTeam((previous) =>
          previous.map((member) =>
            member.email === change.email
              ? { ...member, role: change.role }
              : member,
          ),
        )
        setRoleDrafts((previous) => {
          const next = { ...previous }
          delete next[change.email]
          return next
        })
      }
      if (change.kind === "remove") {
        setTeam((previous) =>
          previous.filter((member) => member.email !== change.member.email),
        )
        setRoleDrafts((previous) => {
          const next = { ...previous }
          delete next[change.member.email]
          return next
        })
        setPendingRemoval(null)
      }
    })
  }
  async function inviteMember(event?: FormEvent) {
    event?.preventDefault()
    const email = invite.trim(),
      duplicate = team.some(
        (member) =>
          member.email.toLocaleLowerCase() === email.toLocaleLowerCase(),
      )
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || duplicate) {
      setInviteError(
        duplicate
          ? "This email is already in the list."
          : "Check the invitation email.",
      )
      focusWorkflowError(form.current)
      return
    }
    setInviteError("")
    await changeTeam({
      kind: "invite",
      value: {
        name: email.split("@")[0],
        email,
        role: initialData.defaultInviteRole,
      },
    })
  }
  function retryTeam() {
    const previous = lastTeamChange.current
    if (previous?.kind === "invite") void inviteMember()
    else if (previous) void changeTeam(previous)
  }
  const feedback = (retry: () => void) => (
    <WorkflowFeedback
      action={action}
      onRetry={retry}
    />
  )
  if (variant === 0)
    return (
      <WorkflowExampleFrame
        title="A small space to introduce yourself."
        description="Edit the profile and compare Save with Cancel."
        icon={<UserRound aria-hidden="true" />}
      >
        <div className="profile-avatar">
          <Avatar>
            <AvatarFallback>
              {Array.from(profile.name).slice(0, 2).join("") || "ME"}
            </AvatarFallback>
          </Avatar>
          <span>
            <strong>{baseline.name}</strong>
            <small>Profile preview</small>
          </span>
        </div>
        <form
          ref={form}
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void saveProfile()
          }}
        >
          <Field className="flow-field">
            <FieldLabel htmlFor={id + "-name"}>Name</FieldLabel>
            <Input
              id={id + "-name"}
              value={profile.name}
              maxLength={30}
              disabled={locked}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? id + "-name-error" : undefined}
              onChange={(event) => {
                setProfile((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
                action.reset()
              }}
            />
            {errors.name && (
              <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
            )}
          </Field>
          <Field className="flow-field">
            <FieldLabel htmlFor={id + "-email"}>Example email</FieldLabel>
            <Input
              id={id + "-email"}
              type="email"
              value={profile.email}
              maxLength={254}
              disabled={locked}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? id + "-email-error" : undefined}
              onChange={(event) => {
                setProfile((previous) => ({
                  ...previous,
                  email: event.target.value,
                }))
                action.reset()
              }}
            />
            {errors.email && (
              <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
            )}
          </Field>
          <Field className="flow-field">
            <FieldLabel htmlFor={id + "-bio"}>Short bio</FieldLabel>
            <Textarea
              id={id + "-bio"}
              value={profile.bio}
              maxLength={140}
              disabled={locked}
              rows={3}
              aria-describedby={id + "-bio-count"}
              onChange={(event) => {
                setProfile((previous) => ({
                  ...previous,
                  bio: event.target.value,
                }))
                action.reset()
              }}
            />
            <span
              id={id + "-bio-count"}
              className="char-count"
            >
              {profile.bio.length}/140
            </span>
          </Field>
          <div className="flow-actions">
            <Button
              type="submit"
              disabled={!dirty || locked}
            >
              {action.busy ? "Saving…" : "Save changes"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={!dirty || locked}
              onClick={() => {
                setProfile({ ...baseline })
                setErrors({})
                action.reset()
              }}
            >
              Cancel
            </Button>
          </div>
          {feedback(() => void saveProfile())}
        </form>
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 1)
    return (
      <WorkflowExampleFrame
        title="Just the updates you need, your way."
        description="Try enabling and disabling notification channels."
        icon={<Bell aria-hidden="true" />}
      >
        <div className="preferences-list">
          {initialData.notificationChannels.map((channel, index) => (
            <label
              key={channel.id}
              htmlFor={id + "-notify-" + channel.id}
            >
              <span>
                <strong>{channel.title}</strong>
                <small>{channel.text}</small>
              </span>
              <Switch
                id={id + "-notify-" + channel.id}
                checked={!!notifications[index]}
                disabled={locked}
                onCheckedChange={(value) => {
                  setNotifications((previous) =>
                    previous.map((item, key) => (key === index ? value : item)),
                  )
                  action.reset()
                }}
              />
            </label>
          ))}
        </div>
        <Button
          type="button"
          className="flow-primary"
          disabled={locked}
          onClick={() => void saveNotifications()}
        >
          {action.busy ? "Saving…" : "Save notification settings"}
        </Button>
        {feedback(() => void saveNotifications())}
        <WorkflowNote>
          Actual email and notification preferences are unaffected.
        </WorkflowNote>
      </WorkflowExampleFrame>
    )
  if (variant === 2)
    return (
      <WorkflowExampleFrame
        title="Manage the people you work with."
        description="Add example members or change their roles."
        icon={<Users aria-hidden="true" />}
        wide
      >
        <form
          ref={form}
          className="invite-form"
          noValidate
          onSubmit={(event) => void inviteMember(event)}
        >
          <Input
            aria-label="Teammate invitation email"
            placeholder="teammate@example.com"
            type="email"
            value={invite}
            maxLength={254}
            disabled={locked}
            aria-invalid={!!inviteError}
            aria-describedby={inviteError ? id + "-invite-error" : undefined}
            onChange={(event) => {
              setInvite(event.target.value)
              setInviteError("")
              action.reset()
            }}
          />
          <Button
            type="submit"
            disabled={locked}
          >
            <Plus aria-hidden="true" />
            Add invitation
          </Button>
        </form>
        {inviteError && (
          <FieldError id={id + "-invite-error"}>{inviteError}</FieldError>
        )}
        {!team.length && (
          <ContentState
            state="empty"
            title="No team members have been added."
            description="Enter an email to add your first teammate."
          />
        )}
        <div className="team-list">
          {team.map((member) => {
            const self =
                member.email.trim().toLocaleLowerCase() ===
                initialData.currentUserEmail.trim().toLocaleLowerCase(),
              pending = roleDrafts[member.email]
            return (
              <div
                key={member.email}
                className="team-row"
              >
                <Avatar>
                  <AvatarFallback>
                    {Array.from(member.name).slice(0, 2).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="team-identity">
                  <strong>{member.name}</strong>
                  <small>{member.email}</small>
                </span>
                <div className="team-role">
                  <WorkflowSelect
                    label={\`\${member.name} Role\`}
                    value={pending ?? member.role}
                    options={initialData.roles}
                    disabled={locked || self}
                    onValueChange={(value) => {
                      setRoleDrafts((previous) => ({
                        ...previous,
                        [member.email]: value,
                      }))
                      void changeTeam({
                        kind: "role",
                        email: member.email,
                        role: value,
                        original: member,
                      })
                    }}
                  />
                  {pending !== undefined &&
                    pending !== member.role &&
                    !action.busy && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={locked}
                        aria-label={\`\${member.name} Save role again\`}
                        onClick={() =>
                          void changeTeam({
                            kind: "role",
                            email: member.email,
                            role: pending,
                            original: member,
                          })
                        }
                      >
                        Save role
                      </Button>
                    )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={locked || self}
                  aria-label={\`\${member.name} Remove example member\`}
                  onClick={() => {
                    action.reset()
                    setPendingRemoval(member)
                  }}
                >
                  <X aria-hidden="true" />
                </Button>
              </div>
            )
          })}
        </div>
        {!pendingRemoval && feedback(retryTeam)}
        <Dialog
          open={!!pendingRemoval}
          onOpenChange={(open) => {
            if (!open && !action.busy) {
              setPendingRemoval(null)
              lastTeamChange.current = null
              action.reset()
            }
          }}
        >
          <DialogContent
            showCloseButton={!action.busy}
            className="sul-workflow-example workflow-remove-dialog"
            onEscapeKeyDown={(event) => {
              if (action.busy) event.preventDefault()
            }}
          >
            <DialogHeader>
              <DialogTitle>Remove this example member?</DialogTitle>
              <DialogDescription>
                {pendingRemoval?.name} · {pendingRemoval?.email} Removes the item from the list. Your application handles actual account deletion.
              </DialogDescription>
            </DialogHeader>
            {feedback(() => {
              if (pendingRemoval)
                void changeTeam({ kind: "remove", member: pendingRemoval })
            })}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={action.busy}
                onClick={() => {
                  setPendingRemoval(null)
                  lastTeamChange.current = null
                  action.reset()
                }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                disabled={locked}
                onClick={() => {
                  if (pendingRemoval)
                    void changeTeam({ kind: "remove", member: pendingRemoval })
                }}
              >
                {action.busy ? "Processing…" : "Remove"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <WorkflowNote>
          Only the sample list changes; no real roles or invitations are modified.
        </WorkflowNote>
      </WorkflowExampleFrame>
    )
  if (variant === 3) {
    const allowed =
      initialData.roles.find((item) => item.value === role)?.permissions ?? []
    return (
      <WorkflowExampleFrame
        title="The right access for each role."
        description="Available actions change when you select a role."
        icon={<ShieldCheck aria-hidden="true" />}
      >
        <Field className="flow-field">
          <FieldLabel htmlFor={id + "-role"}>Role to preview</FieldLabel>
          <WorkflowSelect
            id={id + "-role"}
            label="Role to preview"
            value={role}
            options={initialData.roles}
            disabled={readOnly}
            onValueChange={setRole}
          />
        </Field>
        <div className="permission-matrix">
          {initialData.permissions.map((permission) => (
            <div key={permission.id}>
              <span>{permission.label}</span>
              <span
                className={
                  allowed.includes(permission.id) ? "allowed" : "denied"
                }
              >
                {allowed.includes(permission.id) ? (
                  <Check
                    size={15}
                    aria-hidden="true"
                  />
                ) : (
                  <X
                    size={15}
                    aria-hidden="true"
                  />
                )}
                {allowed.includes(permission.id) ? "Allowed" : "Limit"}
              </span>
            </div>
          ))}
        </div>
        <div
          className="permission-summary"
          role="status"
        >
          {initialData.roles.find((item) => item.value === role)?.label} ·{" "}
          {
            initialData.permissions.filter((permission) =>
              allowed.includes(permission.id),
            ).length
          }
           available actions
        </div>
        <WorkflowNote>
          A role-based UI example; actual access permissions are unchanged.
        </WorkflowNote>
      </WorkflowExampleFrame>
    )
  }
  return (
    <WorkflowExampleFrame
      title="Work in your familiar rhythm."
      description="Try changing the preview theme and list density."
      icon={<Monitor aria-hidden="true" />}
    >
      <Field className="flow-field">
        <FieldLabel htmlFor={id + "-mode"}>Preview theme</FieldLabel>
        <WorkflowSelect
          id={id + "-mode"}
          label="Preview theme"
          value={appearance.mode}
          options={initialData.modes}
          disabled={locked}
          onValueChange={(value) => {
            setAppearance((previous) => ({ ...previous, mode: value }))
            action.reset()
          }}
        />
      </Field>
      <Field className="flow-field">
        <FieldLabel id={id + "-density-label"}>List density</FieldLabel>
        <ToggleGroup
          type="single"
          value={appearance.density}
          disabled={locked}
          aria-labelledby={id + "-density-label"}
          onValueChange={(value) => {
            if (value) {
              setAppearance((previous) => ({ ...previous, density: value }))
              action.reset()
            }
          }}
        >
          {initialData.densities.map((item) => (
            <ToggleGroupItem
              key={item.value}
              value={item.value}
            >
              {item.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Field>
      <div
        className={\`appearance-sample\${appearance.mode === "dark" ? " sample-dark" : ""}\${appearance.density === "compact" ? " sample-compact" : ""}\`}
      >
        <strong>My project</strong>
        {initialData.projects.map((project) => (
          <div key={project.id}>
            <span>{project.name}</span>
            <span>{project.status}</span>
          </div>
        ))}
      </div>
      <Button
        type="button"
        className="flow-primary"
        disabled={locked}
        onClick={() => void saveAppearance()}
      >
        {action.busy ? "Saving…" : "Save appearance settings"}
      </Button>
      {feedback(() => void saveAppearance())}
      <WorkflowNote />
    </WorkflowExampleFrame>
  )
}

/** Copy this default export for a memory demo, or render SettingsView with host data/callbacks. */
export default function Example({
  variant = 0,
  ...props
}: Omit<SettingsViewProps, "initialData" | "variant"> & {
  variant?: number
} = {}) {
  return (
    <SettingsView
      variant={variant}
      initialData={sampleData}
      {...props}
    />
  )
}
`,rs=`"use client"

/**
 * Keep OnboardingExample.tsx, WorkflowExampleFrame.tsx, workflow-example.css,
 * and onboarding-demo.samples.json in the same folder. Install the listed UI first.
 * Both the shared frame TSX and dedicated CSS are required to reproduce the preview.
 * The frame imports the CSS. The schema file is optional validation documentation.
 * Render OnboardingView with host data/onComplete for a real service integration.
 */
import { useEffect, useId, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  Layers2,
  Plus,
  Rocket,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ContentState } from "@/components/ui/content-state"
import {
  WorkflowExampleFrame,
  WorkflowNote,
  WorkflowFeedback,
  useWorkflowAction,
} from "./WorkflowExampleFrame"
import sampleData from "@/sample-data/previews/onboarding-demo.samples.json"

export type OnboardingData = Omit<typeof sampleData, "initialValue"> & {
  initialValue: {
    checkedTaskIds: string[]
    workspaceName: string
    teamType: string
    workspaceId: string
    interestIds: string[]
  }
}
export type OnboardingAction =
  | { kind: "checklist"; taskIds: string[] }
  | { kind: "wizard"; workspaceName: string; teamType: string }
  | { kind: "workspace"; workspaceId: string }
  | { kind: "interests"; interestIds: string[] }
  | { kind: "continue" }
  | { kind: "start-project" }
export type OnboardingViewProps = {
  variant: number
  initialData: OnboardingData
  onComplete?: (action: OnboardingAction) => Promise<void> | void
  onNotice?: (message: string) => void
  readOnly?: boolean
}

/** Initial values are local drafts. Change the React key when changing users/workspaces. */
export function OnboardingView({
  variant,
  initialData,
  onComplete,
  onNotice,
  readOnly = false,
}: OnboardingViewProps) {
  const id = useId(),
    action = useWorkflowAction(),
    nameInput = useRef<HTMLInputElement>(null),
    stepHeading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const [checked, setChecked] = useState<string[]>(() =>
    [...new Set(initialData.initialValue.checkedTaskIds)].filter((key) =>
      initialData.tasks.some((task) => task.id === key),
    ),
  )
  const [step, setStep] = useState(0),
    [name, setName] = useState(initialData.initialValue.workspaceName)
  const [teamType, setTeamType] = useState(initialData.initialValue.teamType),
    [error, setError] = useState("")
  const [workspaceId, setWorkspaceId] = useState(
    initialData.initialValue.workspaceId,
  )
  const [interests, setInterests] = useState<string[]>(() =>
    [...new Set(initialData.initialValue.interestIds)].filter((key) =>
      initialData.interests.some((item) => item.id === key),
    ),
  )
  const [completed, setCompleted] = useState(false),
    [started, setStarted] = useState(false)
  const locked = readOnly || action.busy,
    tasks = initialData.tasks
  const teamTypeLabel =
    initialData.teamTypes.find((item) => item.value === teamType)?.label ??
    teamType
  const workspace = initialData.workspaces.find(
    (item) => item.id === workspaceId,
  )
  const interestLabels = interests.map(
    (key) =>
      initialData.interests.find((item) => item.id === key)?.label ?? key,
  )
  const progress = tasks.length
    ? Math.round((checked.length / tasks.length) * 100)
    : 0
  useEffect(() => {
    if (moved.current) {
      stepHeading.current?.focus()
      moved.current = false
    }
  }, [step])
  async function finish(
    value: OnboardingAction,
    message: string,
    apply: () => void = () => setCompleted(true),
  ) {
    if (readOnly) return
    const ok = await action.run(
      () => onComplete?.(structuredClone(value)),
      message,
    )
    if (ok) {
      apply()
      onNotice?.(message)
    }
  }
  function toggleTask(key: string, value: boolean) {
    if (locked) return
    const next = value
      ? [...new Set([...checked, key])]
      : checked.filter((item) => item !== key)
    setChecked(next)
    setCompleted(false)
    action.reset()
    if (tasks.length > 0 && next.length === tasks.length)
      void finish(
        { kind: "checklist", taskIds: next },
        "Everything is ready. Shall we begin?",
      )
  }
  function moveStep(next: number) {
    moved.current = true
    setStep(next)
    action.reset()
  }
  async function next() {
    if (locked) return
    if (step === 0 && !name.trim()) {
      setError("Enter a workspace name.")
      requestAnimationFrame(() => nameInput.current?.focus())
      return
    }
    if (
      step === 1 &&
      !initialData.teamTypes.some((item) => item.value === teamType)
    ) {
      setError("Choose a team type.")
      return
    }
    setError("")
    if (step < 2) moveStep(step + 1)
    else
      await finish(
        { kind: "wizard", workspaceName: name.trim(), teamType },
        "Step-by-step setup complete.",
      )
  }
  if (variant === 0)
    return (
      <WorkflowExampleFrame
        title="One step at a time toward the first success."
        description="Completing checklist items increases progress."
        icon={<CheckCheck aria-hidden="true" />}
      >
        <div className="checklist-progress">
          <strong>{progress}%</strong>
          <span>
            {checked.length}/{tasks.length} Completed
          </span>
        </div>
        <Progress
          value={progress}
          aria-label="Getting-started checklist progress"
        />
        {!tasks.length && (
          <ContentState
            state="empty"
            title="No checklist items."
            description="Provide the initial items from your application."
          />
        )}
        <div className="onboarding-checklist">
          {tasks.map((task, index) => (
            <label
              key={task.id}
              htmlFor={id + "-task-" + index}
              className={checked.includes(task.id) ? "done" : ""}
            >
              <Checkbox
                id={id + "-task-" + index}
                checked={checked.includes(task.id)}
                disabled={locked}
                onCheckedChange={(value) => toggleTask(task.id, value === true)}
              />
              <span>{task.label}</span>
              <small>{task.duration}</small>
            </label>
          ))}
        </div>
        <WorkflowFeedback
          action={action}
          onRetry={() =>
            void finish(
              { kind: "checklist", taskIds: checked },
              "Everything is ready. Shall we begin?",
            )
          }
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 1)
    return (
      <WorkflowExampleFrame
        title="Preparing a space for our team."
        description="Input is preserved when returning to the previous step."
        icon={<Rocket aria-hidden="true" />}
      >
        <ol
          className="wizard-steps"
          aria-label="Setup steps"
        >
          {initialData.steps.map((label, index) => (
            <li
              key={label}
              aria-current={step === index ? "step" : undefined}
              className={step >= index ? "active" : ""}
            >
              <span>
                {step > index ? (
                  <Check
                    size={12}
                    aria-hidden="true"
                  />
                ) : (
                  index + 1
                )}
              </span>
              {label}
            </li>
          ))}
        </ol>
        {completed ? (
          <div className="auth-success">
            <div className="success-orbit">
              <Check
                size={27}
                aria-hidden="true"
              />
            </div>
            <h4>{name.trim()} Ready!</h4>
            <p>{teamTypeLabel} Workspace setup finished.</p>
            <Button
              type="button"
              variant="outline"
              disabled={readOnly}
              onClick={() => {
                setCompleted(false)
                moveStep(0)
              }}
            >
              Set up again
            </Button>
          </div>
        ) : (
          <>
            <div className="wizard-body">
              <h4
                ref={stepHeading}
                tabIndex={-1}
                className="workflow-step-heading"
              >
                {initialData.steps[step]}
              </h4>
              {step === 0 ? (
                <Field className="flow-field">
                  <FieldLabel htmlFor={id + "-name"}>
                    Workspace name
                  </FieldLabel>
                  <Input
                    ref={nameInput}
                    id={id + "-name"}
                    value={name}
                    maxLength={80}
                    disabled={locked}
                    placeholder="Example: Acme Studio"
                    aria-invalid={!!error}
                    aria-describedby={error ? id + "-name-error" : undefined}
                    onChange={(event) => {
                      setName(event.target.value)
                      setError("")
                      action.reset()
                    }}
                  />
                  {error && (
                    <FieldError id={id + "-name-error"}>{error}</FieldError>
                  )}
                </Field>
              ) : step === 1 ? (
                <RadioGroup
                  className="option-cards"
                  value={teamType}
                  disabled={locked}
                  onValueChange={(value) => {
                    setTeamType(value)
                    setError("")
                  }}
                  aria-label="Team type"
                >
                  {initialData.teamTypes.map((item, index) => (
                    <label
                      key={item.value}
                      htmlFor={id + "-type-" + index}
                      data-selected={teamType === item.value}
                    >
                      <RadioGroupItem
                        className="sr-only"
                        id={id + "-type-" + index}
                        value={item.value}
                      />
                      <span>{item.label}</span>
                      <small>{item.description}</small>
                      {teamType === item.value && (
                        <Check
                          size={15}
                          aria-hidden="true"
                        />
                      )}
                    </label>
                  ))}
                </RadioGroup>
              ) : (
                <div className="review-summary">
                  <h4>Check the settings.</h4>
                  <dl>
                    <div>
                      <dt>Workspace</dt>
                      <dd>{name.trim()}</dd>
                    </div>
                    <div>
                      <dt>Usage type</dt>
                      <dd>{teamTypeLabel}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
            <div className="wizard-actions">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0 || locked}
                onClick={() => moveStep(step - 1)}
              >
                <ArrowLeft aria-hidden="true" />
                Previous
              </Button>
              <Button
                type="button"
                disabled={locked}
                onClick={() => void next()}
              >
                {action.busy ? "Processing…" : step === 2 ? "Setup complete" : "Next"}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </>
        )}
        <WorkflowFeedback
          action={action}
          onRetry={() => void next()}
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 2)
    return (
      <WorkflowExampleFrame
        title="Which workspace would you like to start in?"
        description="Try choosing a workspace."
        icon={<Layers2 aria-hidden="true" />}
      >
        {initialData.workspaces.length > 0 && (
          <RadioGroup
            className="workspace-options"
            value={workspaceId}
            disabled={locked}
            aria-label="Workspace to use"
            onValueChange={(value) => {
              setWorkspaceId(value)
              setCompleted(false)
              action.reset()
            }}
          >
            {initialData.workspaces.map((item, index) => (
              <label
                key={item.id}
                htmlFor={id + "-workspace-" + index}
                data-selected={workspaceId === item.id}
              >
                <RadioGroupItem
                  id={id + "-workspace-" + index}
                  className="sr-only"
                  value={item.id}
                />
                <span className={\`workspace-symbol ws-\${index}\`}>
                  {Array.from(item.name)[0] ?? "?"}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.memberCount} members</small>
                </span>
                {workspaceId === item.id && (
                  <Check
                    size={17}
                    aria-hidden="true"
                  />
                )}
              </label>
            ))}
          </RadioGroup>
        )}
        {!initialData.workspaces.length && (
          <ContentState
            state="empty"
            title="No workspace is available."
            description="Provide the workspace list from your application."
          />
        )}
        <Button
          type="button"
          className="flow-primary"
          disabled={locked || !workspace}
          onClick={() =>
            void finish(
              { kind: "workspace", workspaceId },
              \`\${workspace?.name} Selection complete\`,
            )
          }
        >
          Continue to selected workspace
          <ArrowRight aria-hidden="true" />
        </Button>
        <WorkflowFeedback
          action={action}
          onRetry={() =>
            void finish(
              { kind: "workspace", workspaceId },
              \`\${workspace?.name} Selection complete\`,
            )
          }
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  if (variant === 3)
    return (
      <WorkflowExampleFrame
        title="What interests you?"
        description="Choose at least one interest to prepare a personalized start screen."
        icon={<Users aria-hidden="true" />}
      >
        {!initialData.interests.length && (
          <ContentState
            state="empty"
            title="No interests are available."
            description="Provide the list of interests from your application."
          />
        )}
        <ToggleGroup
          type="multiple"
          value={interests}
          disabled={locked}
          className="interest-grid"
          aria-label="Interests"
          onValueChange={(value) => {
            setInterests(value)
            setCompleted(false)
            action.reset()
          }}
        >
          {initialData.interests.map((item) => (
            <ToggleGroupItem
              key={item.id}
              value={item.id}
            >
              {interests.includes(item.id) ? (
                <Check
                  size={14}
                  aria-hidden="true"
                />
              ) : (
                <Plus
                  size={14}
                  aria-hidden="true"
                />
              )}
              <span>{item.label}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p
          className="selection-count"
          role="status"
        >
          {interests.length} selected
        </p>
        <Button
          type="button"
          className="flow-primary"
          disabled={locked || !interests.length}
          onClick={() =>
            void finish(
              { kind: "interests", interestIds: interests },
              \`\${interestLabels.join(" · ")} prepared around your choices.\`,
            )
          }
        >
          Customization complete
          <ArrowRight aria-hidden="true" />
        </Button>
        <WorkflowFeedback
          action={action}
          onRetry={() =>
            void finish(
              { kind: "interests", interestIds: interests },
              \`\${interestLabels.join(" · ")} prepared around your choices.\`,
            )
          }
        />
        <WorkflowNote />
      </WorkflowExampleFrame>
    )
  return (
    <WorkflowExampleFrame
      title={
        started ? "Where the next idea begins." : "Great, everything is ready!"
      }
      description={
        started
          ? "An example first screen after setup."
          : "Explore the flow from completion to the next action."
      }
      icon={<Rocket aria-hidden="true" />}
    >
      {started ? (
        <div className="first-project">
          <ContentState
            state="empty"
            title="My project"
            description="Create your first project and gather your team's ideas."
            actionLabel="Start a new project"
            busy={locked}
            onAction={() =>
              void finish(
                { kind: "start-project" },
                "Ready to start the first project",
              )
            }
          />
          <WorkflowFeedback
            action={action}
            onRetry={() =>
              void finish(
                { kind: "start-project" },
                "Ready to start the first project",
              )
            }
          />
          <Button
            type="button"
            variant="ghost"
            disabled={locked}
            onClick={() => {
              setStarted(false)
              setCompleted(false)
              action.reset()
            }}
          >
            Back to completion screen
          </Button>
        </div>
      ) : (
        <div className="completion-screen">
          <div className="success-orbit">
            <Check
              size={30}
              aria-hidden="true"
            />
          </div>
          <h4>Start your team's next chapter.</h4>
          <p>Your profile, workspace, and team settings are ready.</p>
          <Button
            type="button"
            disabled={locked}
            onClick={() =>
              void finish(
                { kind: "continue" },
                "Ready to open the project screen.",
                () => {
                  setStarted(true)
                  action.reset()
                },
              )
            }
          >
            Go to project
            <ArrowRight aria-hidden="true" />
          </Button>
          <span className="completion-detail">
            You can change these settings later.
          </span>
          <WorkflowFeedback
            action={action}
            onRetry={() =>
              void finish(
                { kind: "continue" },
                "Ready to open the project screen.",
                () => {
                  setStarted(true)
                  action.reset()
                },
              )
            }
          />
        </div>
      )}
      <WorkflowNote />
    </WorkflowExampleFrame>
  )
}

/** This wrapper uses JSON samples and browser memory; callbacks connect a host service. */
export default function Example({
  variant = 0,
  ...props
}: Omit<OnboardingViewProps, "initialData" | "variant"> & {
  variant?: number
} = {}) {
  return (
    <OnboardingView
      variant={variant}
      initialData={sampleData}
      {...props}
    />
  )
}
`,is=`"use client"

/** Shared frame. Keep it beside SettingsExample/OnboardingExample.
 * The workflow-example.css import below controls spacing, responsive behavior, and status styling.
 * This TSX and CSS are supplied together; the full site's CSS and internal demo helpers are unnecessary.
 */

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Layers2 } from "lucide-react"
import { FormFeedback } from "@/components/ui/form-feedback"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import "./workflow-example.css"

export function WorkflowExampleFrame({
  title,
  description,
  icon,
  wide,
  children,
}: {
  title: string
  description: string
  icon?: ReactNode
  wide?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={\`sul-workflow-example flow-panel\${wide ? " flow-wide" : ""}\`}
    >
      <header className="flow-heading">
        <div className="flow-icon">
          {icon ?? <Layers2 aria-hidden="true" />}
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      <div className="flow-content">{children}</div>
    </section>
  )
}
export function WorkflowNote({ children }: { children?: ReactNode }) {
  return (
    <p className="demo-note">
      {children ??
        "Sample data · Changes remain within this example. Connect real persistence through application callbacks."}
    </p>
  )
}
export function WorkflowSelect({
  id,
  label,
  value,
  options,
  onValueChange,
  disabled,
  describedBy,
}: {
  id?: string
  label: string
  value: string
  options: readonly { value: string; label: string }[]
  onValueChange: (value: string) => void
  disabled?: boolean
  describedBy?: string
}) {
  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        aria-label={label}
        aria-describedby={describedBy}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
export function useWorkflowAction() {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [message, setMessage] = useState("")
  const locked = useRef(false),
    alive = useRef(false)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  async function run(work: () => Promise<void> | void, success: string) {
    if (locked.current || !alive.current) return false
    locked.current = true
    setBusy(true)
    setError("")
    setMessage("")
    try {
      await work()
      if (!alive.current) return false
      setMessage(success)
      return true
    } catch (cause) {
      if (alive.current)
        setError(
          cause instanceof Error && cause.message.trim()
            ? cause.message
            : "Could not complete the request. Please try again.",
        )
      return false
    } finally {
      locked.current = false
      if (alive.current) setBusy(false)
    }
  }
  function reset() {
    if (!locked.current) {
      setError("")
      setMessage("")
    }
  }
  return { busy, error, message, run, reset }
}
export function WorkflowFeedback({
  action,
  onRetry,
}: {
  action: ReturnType<typeof useWorkflowAction>
  onRetry?: () => void
}) {
  return (
    <div className="workflow-feedback">
      {action.busy && (
        <FormFeedback
          tone="info"
          title="Processing. Please wait."
        />
      )}
      {action.error && (
        <FormFeedback
          tone="error"
          title={action.error}
          onRetry={onRetry}
          busy={action.busy}
        />
      )}
      {action.message && (
        <FormFeedback
          tone="success"
          title={action.message}
        />
      )}
    </div>
  )
}
export function focusWorkflowError(root: HTMLElement | null) {
  requestAnimationFrame(() =>
    root?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
  )
}
`,as=`/* Required accompanying styles: save beside WorkflowExampleFrame.tsx.
   The shared frame imports this CSS. Do not copy the entire site's CSS.
   All selectors are scoped to .sul-workflow-example. */

.sul-workflow-example.flow-panel {
  background: var(--card);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  max-width: var(--space-430);
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
  box-shadow: var(--theme-shadow-detail-4);
}

.sul-workflow-example.flow-panel.flow-wide {
  max-width: 100%;
}

.sul-workflow-example .flow-heading {
  padding: var(--space-26) var(--space-26) var(--space-18);
}

.sul-workflow-example .flow-heading h3 {
  font-size: var(--font-22);
  line-height: 1.45;
  font-weight: 600;
  letter-spacing: calc(var(--font-0_9) * -1);
  margin: var(--space-15) 0 var(--space-9);
}

.sul-workflow-example .flow-heading p {
  font-size: var(--font-12);
  line-height: 1.85;
  color: var(--muted-foreground);
  margin: 0;
}

.sul-workflow-example .flow-icon {
  width: var(--space-37);
  height: var(--space-37);
  border-radius: calc(var(--radius) * 9 / 8);
  background: color-mix(in srgb, var(--primary), transparent 93%);
  display: grid;
  place-items: center;
  color: var(--primary);
}

.sul-workflow-example .flow-icon > svg {
  width: var(--space-20);
  height: var(--space-20);
}

.sul-workflow-example .flow-content {
  padding: 0 var(--space-26) var(--space-12);
}

.sul-workflow-example .flow-content h4 {
  font-size: var(--font-16);
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: calc(var(--font-0_5) * -1);
  margin: 0 0 var(--space-10);
}

.sul-workflow-example .flow-content p {
  line-height: 1.8;
}

.sul-workflow-example .flow-content .flow-primary {
  width: 100%;
  font-size: var(--font-12);
  height: var(--space-38);
  margin-top: var(--space-7);
}

.sul-workflow-example .flow-content [data-slot="button"] {
  font-size: var(--font-12);
}

.sul-workflow-example .flow-content [data-slot="input"] {
  font-size: var(--font-12);
  min-height: calc(var(--theme-control-height) * 38 / 36);
  background: var(--card);
}

.sul-workflow-example .flow-field {
  margin-bottom: var(--space-20);
}

.sul-workflow-example .flow-field > label,
.sul-workflow-example .field-label {
  font-size: var(--font-12);
  font-weight: 500;
  display: block;
  margin-bottom: var(--space-9);
}

.sul-workflow-example .flow-field select {
  height: calc(var(--theme-control-height) * 38 / 36);
  font-size: var(--font-12);
}

.sul-workflow-example .flow-content textarea:not([data-slot]) {
  width: 100%;
  resize: vertical;
  background: var(--card);
  color: var(--foreground);
  font: inherit;
  font-size: var(--font-12);
  line-height: 1.8;
  border: var(--theme-border-width) solid var(--input);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  padding: var(--space-9) var(--space-11);
}

.sul-workflow-example .flow-content textarea:not([data-slot]):focus-visible {
  outline: var(--space-2) solid var(--primary);
  outline-offset: var(--space-2);
}

.sul-workflow-example .char-count {
  font-size: var(--font-12);
  display: block;
  text-align: right;
  color: var(--muted-foreground);
  margin-top: var(--space-5);
}

.sul-workflow-example .flow-error {
  font-size: var(--font-12);
  color: var(--destructive);
  margin: var(--space-7) 0;
  line-height: 1.7;
}

.sul-workflow-example .demo-note {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  line-height: 1.8;
  margin: var(--space-20) 0 0;
  padding: var(--space-13) 0 var(--space-2);
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-workflow-example .flow-actions {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  flex-wrap: wrap;
}

.sul-workflow-example .flow-content [data-slot="progress"] {
  height: var(--space-7);
  border-radius: calc(var(--radius) * 10 / 8);
}

.sul-workflow-example .auth-success,
.sul-workflow-example .completion-screen,
.sul-workflow-example .first-project {
  text-align: center;
  padding: var(--space-16) 0 var(--space-10);
}

.sul-workflow-example .auth-success h4,
.sul-workflow-example .completion-screen h4,
.sul-workflow-example .first-project h4 {
  font-size: var(--font-19);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.sul-workflow-example .auth-success p,
.sul-workflow-example .completion-screen p,
.sul-workflow-example .first-project p {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  margin: 0 0 var(--space-23);
}

.sul-workflow-example .success-orbit {
  width: var(--space-69);
  height: var(--space-69);
  background: color-mix(in srgb, var(--foreground), transparent 92%);
  color: var(--foreground);
  border-radius: 50%;
  border: var(--theme-border-width) solid
    color-mix(in srgb, var(--foreground), transparent 78%);
  display: grid;
  place-items: center;
  margin: 0 auto var(--space-24);
  box-shadow: var(--theme-shadow-detail-5);
}

.sul-workflow-example .checklist-progress {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: var(--space-3) 0 var(--space-13);
}

.sul-workflow-example .checklist-progress strong {
  font-size: var(--font-27);
  font-weight: 500;
  letter-spacing: calc(var(--font-1) * -1);
}

.sul-workflow-example .checklist-progress > span {
  font-size: var(--font-12);
  color: var(--muted-foreground);
}

.sul-workflow-example .onboarding-checklist {
  margin-top: var(--space-22);
}

.sul-workflow-example .onboarding-checklist label {
  display: flex;
  align-items: center;
  gap: var(--space-10);
  padding: var(--space-16) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  cursor: pointer;
  font-size: var(--font-12);
}

.sul-workflow-example .onboarding-checklist small {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-workflow-example .onboarding-checklist .done > span {
  text-decoration: line-through;
  color: var(--muted-foreground);
}

.sul-workflow-example .wizard-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
  padding: 0;
  margin: var(--space-1) 0 var(--space-26);
  gap: var(--space-5);
}

.sul-workflow-example .wizard-steps li {
  display: flex;
  align-items: center;
  gap: var(--space-7);
  font-size: var(--font-12);
  color: var(--muted-foreground);
}

.sul-workflow-example .wizard-steps li > span {
  width: var(--space-23);
  height: var(--space-23);
  display: grid;
  place-items: center;
  border: var(--theme-border-width) solid var(--border);
  border-radius: 50%;
  font-size: var(--font-12);
  flex-shrink: 0;
}

.sul-workflow-example .wizard-steps li.active {
  color: var(--primary);
}

.sul-workflow-example .wizard-steps li.active > span {
  background: color-mix(in srgb, var(--primary), transparent 93%);
  border-color: var(--primary);
}

.sul-workflow-example .wizard-body {
  min-height: var(--space-175);
}

.sul-workflow-example .wizard-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-15);
}

.sul-workflow-example .option-cards {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.sul-workflow-example .option-cards button {
  position: relative;
  text-align: left;
  border: var(--theme-border-width) solid var(--border);
  padding: var(--space-13) var(--space-15);
  border-radius: calc(var(--radius) * 6 / 8);
}

.sul-workflow-example .option-cards button > span {
  font-size: var(--font-12);
  display: block;
}

.sul-workflow-example .option-cards button > small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  display: block;
  margin-top: var(--space-5);
}

.sul-workflow-example .option-cards button > svg {
  position: absolute;
  top: var(--space-20);
  right: var(--space-15);
  color: var(--primary);
}

.sul-workflow-example .option-cards button[aria-pressed="true"] {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 97%);
}

.sul-workflow-example .review-summary {
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  padding: var(--space-20) var(--space-16);
}

.sul-workflow-example .review-summary h4 {
  font-size: var(--font-15);
}

.sul-workflow-example .review-summary dl {
  font-size: var(--font-12);
  margin: var(--space-20) 0 0;
}

.sul-workflow-example .review-summary dl > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-15);
  margin-top: var(--space-14);
}

.sul-workflow-example .review-summary dt {
  color: var(--muted-foreground);
}

.sul-workflow-example .review-summary dd {
  margin: 0;
  overflow-wrap: anywhere;
  text-align: right;
}

.sul-workflow-example .workspace-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-9);
  margin-bottom: var(--space-17);
}

.sul-workflow-example .workspace-options > button {
  display: flex;
  align-items: center;
  gap: var(--space-13);
  padding: var(--space-14) var(--space-13);
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 7 / 8);
  text-align: left;
}

.sul-workflow-example .workspace-options > button[aria-pressed="true"] {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 97%);
}

.sul-workflow-example .workspace-options > button > svg {
  margin-left: auto;
  color: var(--primary);
}

.sul-workflow-example .workspace-symbol {
  width: var(--space-33);
  height: var(--space-33);
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
  font-size: var(--font-16);
  font-weight: 600;
  border-radius: calc(var(--radius) * 6 / 8);
  flex-shrink: 0;
}

.sul-workflow-example .workspace-symbol.ws-1 {
  background: var(--theme-color-e5e5e5);
  color: var(--theme-color-7c7c7c);
}

.sul-workflow-example .workspace-symbol.ws-2 {
  background: var(--theme-color-e4e4e4);
  color: var(--theme-color-767676);
}

.sul-workflow-example .workspace-options strong {
  font-size: var(--font-12);
  display: block;
  font-weight: 500;
}

.sul-workflow-example .workspace-options small {
  font-size: var(--font-12);
  display: block;
  color: var(--muted-foreground);
  margin-top: var(--space-5);
}

.sul-workflow-example .interest-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-10);
}

.sul-workflow-example .interest-grid button {
  display: flex;
  align-items: center;
  gap: var(--space-9);
  padding: var(--space-15) var(--space-12);
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  font-size: var(--font-12);
  text-align: left;
}

.sul-workflow-example .interest-grid button[aria-pressed="true"] {
  border-color: var(--primary);
  color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 93%);
}

.sul-workflow-example .selection-count {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  text-align: right;
  margin: var(--space-11) 0 var(--space-17);
}

.sul-workflow-example .completion-detail {
  display: block;
  font-size: var(--font-12);
  color: var(--muted-foreground);
  margin-top: var(--space-16);
}

.sul-workflow-example .first-project > svg {
  color: var(--primary);
  margin: var(--space-5) auto var(--space-22);
}

.sul-workflow-example .first-project > [data-slot="button"]:last-child {
  display: flex;
  margin: var(--space-13) auto 0;
  font-size: var(--font-12);
}

.sul-workflow-example .profile-avatar {
  display: flex;
  align-items: center;
  gap: var(--space-13);
  padding: 0 0 var(--space-22);
}

.sul-workflow-example .profile-avatar [data-slot="avatar"] {
  height: var(--space-43);
  width: var(--space-43);
}

.sul-workflow-example .profile-avatar [data-slot="avatar-fallback"] {
  font-size: var(--font-14);
  background: color-mix(in srgb, var(--primary), transparent 93%);
  color: var(--primary);
}

.sul-workflow-example .profile-avatar strong {
  font-size: var(--font-13);
  font-weight: 500;
  display: block;
}

.sul-workflow-example .profile-avatar small {
  font-size: var(--font-12);
  display: block;
  margin-top: var(--space-5);
  color: var(--muted-foreground);
}

.sul-workflow-example .preferences-list {
  margin-bottom: var(--space-18);
}

.sul-workflow-example .preferences-list label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-20);
  padding: var(--space-19) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
  cursor: pointer;
}

.sul-workflow-example .preferences-list label:first-child {
  padding-top: var(--space-5);
}

.sul-workflow-example .preferences-list strong {
  font-size: var(--font-12);
  font-weight: 500;
  display: block;
}

.sul-workflow-example .preferences-list small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  line-height: 1.8;
  display: block;
  margin-top: var(--space-7);
}

.sul-workflow-example .invite-form {
  display: flex;
  gap: var(--space-8);
  margin-bottom: var(--space-16);
}

.sul-workflow-example .invite-form > input {
  flex: 1;
  min-width: 0;
}

.sul-workflow-example .invite-form > button {
  font-size: var(--font-12);
  flex-shrink: 0;
}

.sul-workflow-example .team-row {
  display: flex;
  align-items: center;
  gap: var(--space-10);
  padding: var(--space-17) 0;
  border-bottom: var(--theme-border-width) solid var(--border);
}

.sul-workflow-example .team-row [data-slot="avatar"] {
  height: var(--space-30);
  width: var(--space-30);
  flex-shrink: 0;
}

.sul-workflow-example .team-row [data-slot="avatar-fallback"] {
  font-size: var(--font-12);
  background: var(--secondary);
}

.sul-workflow-example .team-row > span:not([data-slot="avatar"]) {
  min-width: 0;
  flex: 1;
}

.sul-workflow-example .team-row strong {
  font-size: var(--font-12);
  font-weight: 500;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sul-workflow-example .team-row small {
  font-size: var(--font-12);
  color: var(--muted-foreground);
  display: block;
  margin-top: var(--space-5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sul-workflow-example .team-row select {
  font-size: var(--font-12);
  width: var(--space-77);
  flex-shrink: 0;
  padding: var(--space-6);
  line-height: 1.5;
}

.sul-workflow-example .team-row select:disabled {
  opacity: 0.45;
}

.sul-workflow-example .team-row > [data-slot="button"] {
  height: calc(var(--theme-control-height) * 27 / 36);
  width: calc(var(--theme-control-height) * 27 / 36);
  flex-shrink: 0;
}

.sul-workflow-example .team-row > [data-slot="button"] svg {
  width: var(--space-13);
  height: var(--space-13);
}

.sul-workflow-example .permission-matrix {
  border: var(--theme-border-width) solid var(--border);
  border-radius: calc(var(--radius) * 6 / 8);
  overflow: hidden;
}

.sul-workflow-example .permission-matrix > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-15) var(--space-16);
  font-size: var(--font-12);
}

.sul-workflow-example .permission-matrix > div + div {
  border-top: var(--theme-border-width) solid var(--border);
}

.sul-workflow-example .permission-matrix > div > span:last-child {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  font-size: var(--font-12);
}

.sul-workflow-example .permission-matrix .allowed {
  color: var(--foreground);
}

.sul-workflow-example .permission-matrix .denied {
  color: var(--muted-foreground);
}

.sul-workflow-example .permission-summary {
  margin-top: var(--space-17);
  padding: var(--space-11);
  background: var(--muted);
  text-align: center;
  font-size: var(--font-12);
  color: var(--muted-foreground);
  border-radius: calc(var(--radius) * 5 / 8);
}

.sul-workflow-example .appearance-sample {
  background: var(--theme-color-fbfbfb);
  border: var(--theme-border-width) solid var(--theme-color-dfdfdf);
  border-radius: calc(var(--radius) * 7 / 8);
  padding: var(--space-17);
  color: var(--theme-color-363636);
  margin-bottom: var(--space-20);
}

.sul-workflow-example .appearance-sample > strong {
  font-size: var(--font-12);
  font-weight: 600;
  display: block;
  margin-bottom: var(--space-13);
}

.sul-workflow-example .appearance-sample > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-14) 0;
  border-top: var(--theme-border-width) solid var(--theme-color-dfdfdf);
  font-size: var(--font-12);
  gap: var(--space-10);
}

.sul-workflow-example .appearance-sample > div > span:last-child {
  font-size: var(--font-12);
  color: var(--theme-color-929292);
}

.sul-workflow-example .appearance-sample.sample-dark {
  background: var(--theme-color-2b2b2b);
  color: var(--theme-color-e6e6e6);
  border-color: var(--theme-color-484848);
}

.sul-workflow-example .appearance-sample.sample-dark > div {
  border-color: var(--theme-color-484848);
}

.sul-workflow-example .appearance-sample.sample-compact > div {
  padding: var(--space-8) 0;
}

@container sul-workflow (max-width:540px) {
  .sul-workflow-example .flow-wide .flow-heading {
    padding-left: var(--space-21);
    padding-right: var(--space-21);
  }

  .sul-workflow-example .flow-wide .flow-content {
    padding-left: var(--space-21);
    padding-right: var(--space-21);
  }

  .sul-workflow-example .team-row {
    gap: var(--space-8);
  }

  .sul-workflow-example .team-row [data-slot="avatar"] {
    height: var(--space-26);
    width: var(--space-26);
  }

  .sul-workflow-example .team-row select {
    width: var(--space-67);
  }

  .sul-workflow-example .team-row small {
    font-size: var(--font-12);
  }
}

@container sul-workflow (max-width:350px) {
  .sul-workflow-example .flow-heading {
    padding: var(--space-23) var(--space-19) var(--space-17);
  }

  .sul-workflow-example .flow-content {
    padding: 0 var(--space-19) var(--space-10);
  }

  .sul-workflow-example .flow-heading h3 {
    font-size: var(--font-20);
  }

  .sul-workflow-example .flow-heading p {
    font-size: var(--font-12);
  }

  .sul-workflow-example .flow-wide .flow-heading {
    padding-left: var(--space-17);
    padding-right: var(--space-17);
  }

  .sul-workflow-example .flow-wide .flow-content {
    padding-left: var(--space-17);
    padding-right: var(--space-17);
  }

  .sul-workflow-example .team-row {
    flex-wrap: wrap;
    padding: var(--space-16) 0;
    gap: var(--space-8);
  }

  .sul-workflow-example .team-row > span:not([data-slot="avatar"]) {
    flex: 1;
    min-width: var(--space-125);
  }

  .sul-workflow-example .team-row select {
    margin-left: var(--space-34);
    width: calc(100% - var(--space-74));
  }

  .sul-workflow-example .team-row > [data-slot="button"] {
    width: var(--space-26);
  }

  .sul-workflow-example .invite-form {
    flex-direction: column;
  }

  .sul-workflow-example .invite-form > button {
    width: 100%;
  }

  .sul-workflow-example .flow-content .flow-actions [data-slot="button"] {
    font-size: var(--font-12);
  }

  .sul-workflow-example .wizard-steps {
    gap: var(--space-4);
  }

  .sul-workflow-example .wizard-steps li {
    font-size: var(--font-12);
    gap: var(--space-5);
  }

  .sul-workflow-example .interest-grid button {
    font-size: var(--font-12);
    padding: var(--space-13) var(--space-10);
  }
}

@media (max-width: 600px) {
  .sul-workflow-example.flow-panel {
    border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  }
}
.sul-workflow-example {
  min-width: 0;
  color: var(--foreground);
  font-family: inherit;
  line-height: 1.7;
  container-type: inline-size;
  container-name: sul-workflow;
}

.sul-workflow-example *,
.sul-workflow-example *::before,
.sul-workflow-example *::after {
  box-sizing: border-box;
}

.sul-workflow-example .flow-content [data-slot="input"],
.sul-workflow-example .flow-content [data-slot="select-trigger"],
.sul-workflow-example .flow-content [data-slot="button"],
.sul-workflow-example [data-slot="toggle-group-item"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
  font-size: var(--font-14);
}

.sul-workflow-example .flow-primary {
  height: auto;
  white-space: normal;
}

.sul-workflow-example .flow-field {
  gap: var(--space-8);
  margin-block: 0 var(--space-20);
}

.sul-workflow-example .flow-field > [data-slot="field-label"] {
  margin: 0;
  font-size: var(--font-14);
}

.sul-workflow-example .flow-content [data-slot="field-error"] {
  margin: 0;
  font-size: var(--font-13);
}

.sul-workflow-example .workflow-feedback {
  margin-block: var(--space-16);
  text-align: start;
}

.sul-workflow-example .workflow-feedback:empty {
  display: none;
}

.sul-workflow-example .workflow-feedback [data-slot="form-feedback"] {
  width: 100%;
  min-width: 0;
}

.sul-workflow-example .workflow-step-heading {
  margin-bottom: var(--space-16);
}

.sul-workflow-example .option-cards label {
  position: relative;
  min-height: var(--space-64);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  padding: var(--space-13) var(--space-40) var(--space-13) var(--space-15);
  cursor: pointer;
}

.sul-workflow-example .option-cards label > span {
  display: block;
  font-size: var(--font-14);
}

.sul-workflow-example .option-cards label > small {
  display: block;
  margin-top: var(--space-5);
  color: var(--muted-foreground);
  font-size: var(--font-12);
}

.sul-workflow-example .option-cards label > svg {
  position: absolute;
  top: var(--space-20);
  right: var(--space-15);
}

.sul-workflow-example .option-cards label[data-selected="true"],
.sul-workflow-example .workspace-options label[data-selected="true"] {
  border-color: var(--primary);
  background: color-mix(in srgb, var(--primary), transparent 93%);
}

.sul-workflow-example label:has([data-slot="radio-group-item"]:focus-visible) {
  outline: var(--space-2) solid var(--ring);
  outline-offset: var(--space-3);
}

.sul-workflow-example label:has([data-disabled]) {
  cursor: default;
  opacity: 0.6;
}

.sul-workflow-example .workspace-options label {
  display: flex;
  align-items: center;
  gap: var(--space-13);
  min-height: var(--space-72);
  padding: var(--space-14) var(--space-13);
  border: var(--theme-border-width) solid var(--border);
  border-radius: var(--radius, calc(var(--radius) * 8 / 8));
  cursor: pointer;
}

.sul-workflow-example .workspace-options label > svg {
  margin-left: auto;
  flex-shrink: 0;
}

.sul-workflow-example .workspace-symbol.ws-1,
.sul-workflow-example .workspace-symbol.ws-2 {
  color: var(--theme-color-525252);
}

.sul-workflow-example .interest-grid {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.sul-workflow-example .interest-grid button {
  width: 100%;
  justify-content: flex-start;
  height: auto;
  white-space: normal;
}

.sul-workflow-example .team-role {
  display: grid;
  gap: var(--space-8);
}

.sul-workflow-example .team-role [data-slot="select-trigger"] {
  width: var(--space-120);
}

.sul-workflow-example .team-row > [data-slot="button"] {
  min-width: var(--space-44);
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-workflow-example .appearance-sample > div > span:last-child {
  color: var(--theme-color-626262);
  font-size: var(--font-12);
}

.sul-workflow-example .appearance-sample.sample-dark > div > span:last-child {
  color: var(--theme-color-b0b0b0);
}

.sul-workflow-example .first-project [data-slot="content-state"] {
  border: 0;
  padding: var(--space-8) 0;
}

.sul-workflow-example [data-slot="button"] {
  white-space: normal;
  overflow-wrap: anywhere;
}

@container sul-workflow (max-width: 420px) {
  .sul-workflow-example .flow-heading {
    padding: var(--space-22) var(--space-20) var(--space-18);
  }

  .sul-workflow-example .flow-content {
    padding-inline: var(--space-20);
  }

  .sul-workflow-example .team-row {
    display: grid;
    grid-template-columns: var(--space-32) minmax(0, 1fr) var(--space-44);
    align-items: start;
  }

  .sul-workflow-example .team-role {
    grid-column: 2 / 3;
    grid-row: 2;
  }

  .sul-workflow-example .team-row > [data-slot="button"] {
    grid-column: 3;
    grid-row: 1;
  }

  .sul-workflow-example .team-role [data-slot="select-trigger"] {
    width: 100%;
  }

  .sul-workflow-example .team-identity small,
  .sul-workflow-example .team-identity strong {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .sul-workflow-example .invite-form {
    flex-direction: column;
  }
}

.sul-workflow-example {
  font-size: var(--font-14);
}

.sul-workflow-example.workflow-remove-dialog [data-slot="button"],
.sul-workflow-example.workflow-remove-dialog [data-slot="dialog-close"] {
  min-height: calc(var(--theme-control-height) * 44 / 36);
}

.sul-workflow-example.workflow-remove-dialog [data-slot="dialog-close"] {
  min-width: var(--space-44);
}
`;function K(e){return e===`settings`||e===`onboarding`}var t={},ss=`"use client"

import { useState } from "react"
import {
  SaasOverviewDashboard,
  type SaasOverviewDashboardProps,
  type SaasDashboardPoint,
} from "@/components/saas-ui-lab/overview-dashboard"
import dashboardSamples from "./dashboard-samples.json"

export type DashboardMetricData = {
  id: string
  label: string
  value: number
  currency?: string
  suffix?: string
  decimals?: number
  change?: string
  series: readonly SaasDashboardPoint[]
}
export type DashboardData = {
  title: string
  description: string
  period: string
  periods: readonly { id: string; label: string }[]
  seriesLabel: string
  metrics: readonly DashboardMetricData[]
}
type DashboardViewProps = {
  data: DashboardData
  selectedMetricId?: string
  onMetricSelect?: (id: string) => void
  onPeriodChange?: (id: string) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  onRefresh?: () => Promise<void> | void
  locale?: string
  layout?: SaasOverviewDashboardProps["layout"]
}

function formatMetric(metric: DashboardMetricData, locale: string) {
  if (!Number.isFinite(metric.value)) return "No value"
  const decimals = Number.isInteger(metric.decimals)
    ? Math.max(0, Math.min(6, metric.decimals!))
    : 0
  try {
    return (
      new Intl.NumberFormat(locale, {
        style: metric.currency ? "currency" : "decimal",
        currency: metric.currency,
        maximumFractionDigits: decimals,
      }).format(metric.value) + (metric.suffix ?? "")
    )
  } catch {
    return metric.value.toLocaleString("en-US") + (metric.suffix ?? "")
  }
}

/** Pass your validated JSON response as data; the host owns requests and storage. */
export function DashboardView({
  data,
  selectedMetricId,
  onMetricSelect,
  onPeriodChange,
  loading,
  error,
  onRetry,
  onRefresh,
  locale = "en-US",
  layout = "overview",
}: DashboardViewProps) {
  const selected =
    data.metrics.find((metric) => metric.id === selectedMetricId) ??
    data.metrics[0]
  return (
    <SaasOverviewDashboard
      title={data.title}
      description={data.description}
      period={data.period}
      periods={data.periods}
      onPeriodChange={onPeriodChange}
      selectedMetricId={onMetricSelect ? selected?.id : undefined}
      onMetricSelect={onMetricSelect}
      metrics={data.metrics.map((metric) => ({
        id: metric.id,
        label: metric.label,
        value: formatMetric(metric, locale),
        change: metric.change,
      }))}
      chartTitle={
        selected ? \`\${selected.label} · \${data.seriesLabel}\` : data.seriesLabel
      }
      series={selected?.series ?? []}
      showActivities={false}
      layout={layout}
      loading={loading}
      error={error}
      onRetry={onRetry}
      onRefresh={onRefresh}
    />
  )
}

const reports: readonly Record<string, DashboardData>[] = [
  dashboardSamples.revenue,
  dashboardSamples.acquisition,
  dashboardSamples.activity,
]

export default function Example({ variant = 0 }: { variant?: number }) {
  const [period, setPeriod] = useState("30d")
  const [selectedMetricId, setSelectedMetricId] = useState("")
  const report = reports[variant] ?? reports[0]
  const data = report[period] ?? report["30d"]
  return (
    <DashboardView
      data={data}
      selectedMetricId={selectedMetricId}
      onMetricSelect={setSelectedMetricId}
      onPeriodChange={setPeriod}
    />
  )
}
`,cs=[{path:`dashboard-samples.json`,content:JSON.stringify(q,null,2)+`
`},{path:`dashboard-data.schema.json`,content:JSON.stringify({$schema:`https://json-schema.org/draft/2020-12/schema`,title:`DashboardData`,description:`One report and period. Requests and callbacks are supplied separately by the host.`,type:`object`,additionalProperties:!1,required:[`title`,`description`,`period`,`periods`,`seriesLabel`,`metrics`],properties:{title:{type:`string`},description:{type:`string`},period:{type:`string`,minLength:1},seriesLabel:{type:`string`},periods:{type:`array`,items:{type:`object`,additionalProperties:!1,required:[`id`,`label`],properties:{id:{type:`string`,minLength:1},label:{type:`string`}}}},metrics:{type:`array`,items:{type:`object`,additionalProperties:!1,required:[`id`,`label`,`value`,`series`],properties:{id:{type:`string`,minLength:1},label:{type:`string`},value:{type:`number`},currency:{type:`string`,pattern:`^[A-Z]{3}$`},suffix:{type:`string`},decimals:{type:`integer`,minimum:0,maximum:6},change:{type:`string`},series:{type:`array`,items:{type:`object`,additionalProperties:!1,required:[`label`,`value`],properties:{label:{type:`string`},value:{type:`number`}}}}}}}}},null,2)+`
`}];function n(e){return[q.revenue,q.acquisition,q.activity][e]?.[`30d`]??q.revenue[`30d`]}var J={"input-groups":`"use client"

import sampleData from "@/sample-data/previews/input-group-example.samples.json"

import { useId, useState } from "react"
import { Eye, EyeOff, Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId()
  const [value, setValue] = useState(""),
    [visible, setVisible] = useState(false)
  const projects = structuredClone(sampleData.projects)
  const results = projects.filter((name) => name.includes(value.trim()))
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <Field>
        <FieldLabel htmlFor={id}>
          {variant === 1
            ? "Sample password"
            : variant === 2
              ? "Team notes"
              : "Search projects"}
        </FieldLabel>
        <InputGroup
          aria-label={
            variant === 1
              ? "Enter password"
              : variant === 2
                ? "Enter a note"
                : "Search projects"
          }
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setVisible(false)
          }}
        >
          {variant === 2 ? (
            <InputGroupTextarea
              id={id}
              value={value}
              maxLength={280}
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder="Enter a note to share with your team."
            />
          ) : (
            <InputGroupInput
              id={id}
              value={value}
              type={variant === 1 && !visible ? "password" : "text"}
              autoComplete="off"
              aria-describedby={id + "-hint"}
              onChange={(event) => setValue(event.target.value)}
              placeholder={variant === 1 ? "Test string" : "Project name"}
            />
          )}
          {variant === 0 && (
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
          )}
          <InputGroupAddon align={variant === 2 ? "block-end" : "inline-end"}>
            {variant === 2 ? (
              <InputGroupText>{value.length}/280 characters</InputGroupText>
            ) : variant === 1 ? (
              <InputGroupButton
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                aria-controls={id}
                onClick={() => setVisible(!visible)}
              >
                {visible ? (
                  <EyeOff aria-hidden="true" />
                ) : (
                  <Eye aria-hidden="true" />
                )}
              </InputGroupButton>
            ) : (
              <InputGroupButton
                disabled={!value}
                aria-label="Clear search"
                onClick={() => {
                  setValue("")
                  document.getElementById(id)?.focus()
                }}
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            )}
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription id={id + "-hint"}>
          {variant === 1
            ? "Hides the password again when focus leaves the input group. Use a test string instead of a real password."
            : variant === 2
              ? "Maximum 280 characters. Stored only in screen memory."
              : "Searches only sample projects. Connect real search in your service."}
        </FieldDescription>
      </Field>
      {variant === 0 && (
        <>
          <p role="status">{results.length} results</p>
          <ul className="grid gap-2">
            {results.map((name) => (
              <li
                key={name}
                className="rounded-lg border p-3"
              >
                {name}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
`,"button-groups":`"use client"

import { useState } from "react"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

export default function Example({ variant = 0 }: { variant?: number }) {
  const [page, setPage] = useState(1),
    [zoom, setZoom] = useState(100),
    [message, setMessage] = useState("")
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">
        {variant === 0
          ? "Pagination"
          : variant === 1
            ? "Zoom"
            : "Save action"}
      </h2>
      {variant === 0 ? (
        <>
          <ul className="grid gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <li
                key={index}
                className="rounded-lg border p-3"
              >
                Sample project {(page - 1) * 4 + index + 1}
              </li>
            ))}
          </ul>
          <ButtonGroup aria-label="Sample list pagination">
            <Button
              type="button"
              variant="outline"
              disabled={page === 1}
              aria-label="Previous page"
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{page} / 3</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={page === 3}
              aria-label="Next page"
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </ButtonGroup>
        </>
      ) : variant === 1 ? (
        <>
          <ButtonGroup
            orientation="vertical"
            aria-label="Preview zoom"
          >
            <Button
              type="button"
              variant="outline"
              disabled={zoom >= 150}
              aria-label="Zoom in"
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus aria-hidden="true" />
            </Button>
            <ButtonGroupText aria-live="polite">{zoom}%</ButtonGroupText>
            <Button
              type="button"
              variant="outline"
              disabled={zoom <= 50}
              aria-label="Zoom out"
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus aria-hidden="true" />
            </Button>
          </ButtonGroup>
          <p style={{ fontSize: "calc(var(--font-16) * " + zoom / 100 + ")" }}>
            A workspace built from small combinations.
          </p>
        </>
      ) : (
        <>
          <ButtonGroup aria-label="Save document">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMessage("Draft saved in screen memory.")}
            >
              Save draft
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Other save actions"
                >
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                collisionPadding={16}
              >
                <DropdownMenuItem
                  onSelect={() =>
                    setMessage("Saved a copy in screen memory.")
                  }
                >
                  Save a copy
                </DropdownMenuItem>
                <DropdownMenuItem disabled>Publish to server</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <p role="status">{message || "Choose a save action."}</p>
        </>
      )}
      <p className="text-sm text-muted-foreground">
        Use Tab to reach each button. Connect real data changes to your application's callbacks.
      </p>
    </section>
  )
}
`,sliders:`"use client"

import { useId, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId()
  const [value, setValue] = useState(variant === 1 ? [20, 80] : [40])
  const [disabled, setDisabled] = useState(false),
    [committed, setCommitted] = useState("")
  const title =
    variant === 1 ? "Budget range" : variant === 2 ? "Preview brightness" : "Notification volume"
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2
        id={id}
        className="text-lg font-semibold"
      >
        {title}
      </h2>
      <Slider
        value={value}
        min={0}
        max={100}
        step={variant === 1 ? 5 : 1}
        minStepsBetweenThumbs={variant === 1 ? 1 : 0}
        orientation={variant === 2 ? "vertical" : "horizontal"}
        disabled={disabled}
        aria-labelledby={id}
        thumbLabels={variant === 1 ? ["Minimum budget", "Maximum budget"] : [title]}
        onValueChange={setValue}
        onValueCommit={(next) => setCommitted(next.join(" ~ "))}
      />
      <output aria-live="polite">
        {value.join(" ~ ")}
        {variant === 1 ? "× KRW 10,000" : "%"}
      </output>
      <Button
        type="button"
        variant="outline"
        aria-pressed={disabled}
        onClick={() => setDisabled(!disabled)}
      >
        {disabled ? "Controls enabled" : "Controls locked"}
      </Button>
      <p className="text-sm text-muted-foreground">
        Use arrow keys to adjust, and Home/End to reach the minimum/maximum. Range handles cannot cross.
      </p>
      <p role="status">
        {committed ? "Confirmed value: " + committed : "Try changing the value."}
      </p>
    </section>
  )
}
`,"toggle-groups":`"use client"

import { useState } from "react"
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function Example({ variant = 0 }: { variant?: number }) {
  const [align, setAlign] = useState("left"),
    [format, setFormat] = useState<string[]>([])
  const labels = {
    left: "Left alignment",
    center: "Center alignment",
    right: "Right alignment",
  }
  return (
    <section className="mx-auto grid w-full max-w-lg gap-5 p-4">
      <h2 className="text-lg font-semibold">
        {variant === 1
          ? "Multiple formatting selection"
          : variant === 2
            ? "Vertical alignment tools"
            : "Single alignment selection"}
      </h2>
      {variant === 1 ? (
        <ToggleGroup
          type="multiple"
          value={format}
          onValueChange={setFormat}
          variant="outline"
          aria-label="Text formatting"
        >
          <ToggleGroupItem
            value="bold"
            aria-label="Bold"
          >
            <Bold aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="italic"
            aria-label="Italic"
          >
            <Italic aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="underline"
            aria-label="Underline"
          >
            <Underline aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      ) : (
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(next) => {
            if (next) setAlign(next)
          }}
          orientation={variant === 2 ? "vertical" : "horizontal"}
          spacing={variant === 2 ? 0 : 2}
          variant="outline"
          aria-label="Paragraph alignment"
        >
          <ToggleGroupItem
            value="left"
            aria-label={labels.left}
          >
            <AlignLeft aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="center"
            aria-label={labels.center}
          >
            <AlignCenter aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupItem
            value="right"
            disabled={variant === 2}
            aria-label={labels.right}
          >
            <AlignRight aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      )}
      <p
        className="rounded-lg border p-4"
        style={{
          textAlign: align as "left" | "center" | "right",
          fontWeight: format.includes("bold") ? 700 : 400,
          fontStyle: format.includes("italic") ? "italic" : "normal",
          textDecoration: format.includes("underline") ? "underline" : "none",
        }}
      >
        Create your team's next idea together.
      </p>
      <p role="status">
        {variant === 1
          ? format.length
            ? "Selected formatting: " + format.join(", ")
            : "No formatting selected"
          : labels[align as keyof typeof labels]}
      </p>
      <p className="text-sm text-muted-foreground">
        Move with arrow keys and select with Space. Single alignment always keeps one selection.
      </p>
    </section>
  )
}
`,"form-feedback":`"use client"

import sampleData from "@/sample-data/previews/form-feedback-example.samples.json"

import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { FormFeedback } from "@/components/ui/form-feedback"

type Draft = { name: string; email: string }
type Props = {
  variant?: number
  onSave?: (value: Draft) => Promise<void> | void
}

export default function Example({ variant = 0, onSave }: Props) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    lock = useRef(false),
    attempts = useRef(0)
  const [draft, setDraft] = useState<Draft>(
    structuredClone(sampleData.draft) as Draft,
  )
  const [errors, setErrors] = useState<Partial<Draft>>({}),
    [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: "success" | "error"
    title: string
  } | null>(null)
  const readOnly = variant === 2
  async function save() {
    if (lock.current || readOnly) return
    const value = { name: draft.name.trim(), email: draft.email.trim() }
    const next = {
      name: value.name ? "" : "Enter a team name.",
      email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value.email)
        ? ""
        : "Enter a valid email.",
    }
    setErrors(next)
    setFeedback(null)
    if (next.name || next.email) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    try {
      if (onSave) await onSave(value)
      else {
        await new Promise((resolve) => setTimeout(resolve, 450))
        if (variant === 1 && attempts.current++ === 0)
          throw new Error("Save integration failed. Your input is preserved.")
      }
      setFeedback({ tone: "success", title: "Team settings saved." })
    } catch (error) {
      setFeedback({
        tone: "error",
        title:
          error instanceof Error
            ? error.message
            : "Could not save. Try again.",
      })
    } finally {
      lock.current = false
      setBusy(false)
    }
  }
  function update(key: keyof Draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
    setErrors((previous) => ({ ...previous, [key]: "" }))
    setFeedback(null)
  }
  return (
    <form
      ref={form}
      className="mx-auto grid w-full max-w-lg gap-5 p-4"
      noValidate
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      {readOnly && (
        <FormFeedback title="Read-only example">
          Restrict input and saving according to service permissions.
        </FormFeedback>
      )}
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor={id + "-name"}>Team name</FieldLabel>
          <Input
            id={id + "-name"}
            required
            maxLength={60}
            readOnly={readOnly}
            disabled={busy}
            value={draft.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? id + "-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <FieldError id={id + "-name-error"}>{errors.name}</FieldError>
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={id + "-email"}>Contact email</FieldLabel>
          <Input
            id={id + "-email"}
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            readOnly={readOnly}
            disabled={busy}
            value={draft.email}
            aria-invalid={!!errors.email}
            aria-describedby={
              id + "-hint" + (errors.email ? " " + id + "-email-error" : "")
            }
            onChange={(event) => update("email", event.target.value)}
          />
          <FieldDescription id={id + "-hint"}>
            Try a sample address such as test@example.com.
          </FieldDescription>
          <FieldError id={id + "-email-error"}>{errors.email}</FieldError>
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        disabled={busy || readOnly}
      >
        {busy ? "Saving…" : "Save team settings"}
      </Button>
      {feedback && (
        <FormFeedback
          tone={feedback.tone}
          title={feedback.title}
          busy={busy}
          onDismiss={() => setFeedback(null)}
          onRetry={feedback.tone === "error" ? () => void save() : undefined}
        />
      )}
      <p className="text-sm text-muted-foreground">
        {onSave
          ? "Runs the save callback supplied by your application."
          : "An in-memory example. Connect real saving through onSave."}
      </p>
    </form>
  )
}
`,"search-selects":`"use client"

import { useCallback, useId, useState } from "react"
import { SearchSelect, type SearchOption } from "@/components/ui/search-select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/search-select-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId(),
    [value, setValue] = useState<string | null>(null),
    [values, setValues] = useState<string[]>([])
  const [fail, setFail] = useState(false)
  const loadOptions = useCallback(
    async (query: string, signal: AbortSignal): Promise<SearchOption[]> => {
      // Replace this memory demo with the host's authenticated API; forward signal to fetch.
      await new Promise<void>((resolve, reject) => {
        if (signal.aborted) {
          reject(new DOMException("Aborted", "AbortError"))
          return
        }
        const timer = window.setTimeout(() => {
          signal.removeEventListener("abort", abort)
          resolve()
        }, 250)
        function abort() {
          window.clearTimeout(timer)
          reject(new DOMException("Aborted", "AbortError"))
        }
        signal.addEventListener("abort", abort, { once: true })
      })
      if (fail) throw Error("Sample search failure")
      return sampleData.options.filter((option) =>
        option.label.includes(query.trim()),
      )
    },
    [fail],
  )
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {variant === 2 && (
        <Button
          variant="outline"
          aria-pressed={fail}
          onClick={() => setFail((current) => !current)}
        >
          {fail ? "Disable simulated failure" : "Simulate search failure"}
        </Button>
      )}
      <Field>
        <FieldLabel htmlFor={id}>
          {variant === 1 ? "Contributing owners" : "Owner"}
        </FieldLabel>
        {variant === 1 ? (
          <SearchSelect
            id={id}
            label="Contributing owners"
            multiple
            value={values}
            onValueChange={setValues}
            options={sampleData.options}
            aria-describedby={id + "-hint"}
          />
        ) : (
          <SearchSelect
            id={id}
            label="Owner"
            value={value}
            onValueChange={setValue}
            options={sampleData.options}
            loadOptions={variant === 2 ? loadOptions : undefined}
            aria-describedby={id + "-hint"}
          />
        )}
        <FieldDescription id={id + "-hint"}>
          {variant === 2
            ? "Searches memory instead of an external API. Each new search cancels the previous request."
            : "Search, navigate with arrow keys, and select with Enter. Escape closes the popup and restores focus."}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Selected value:{" "}
        {variant === 1 ? values.join(", ") || "None" : (value ?? "None")}
      </p>
    </div>
  )
}
`,notifications:`"use client"

import { useEffect, useId, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  NotificationToaster,
  toast,
} from "@/components/ui/notification-toaster"
import sampleData from "@/sample-data/previews/notification-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const alive = useRef(true)
  const id = useId(),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("")
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      toast.dismiss(id + "-success")
      toast.dismiss(id + "-error")
      toast.dismiss(id + "-save")
    }
  }, [id])
  async function save() {
    if (busy) return
    setBusy(true)
    toast.loading(sampleData.saving, { id: id + "-save", toasterId: id })
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 500))
      if (!alive.current) return
      setMessage(sampleData.saved)
      toast.success(sampleData.saved, { id: id + "-save", toasterId: id })
    } finally {
      if (alive.current) setBusy(false)
    }
  }
  return (
    <div className="grid min-w-0 gap-4 p-4">
      <p className="text-sm leading-6">
        Try the shared notification queue, dismissal, and actions. Connect real persistence through application callbacks.
      </p>
      {variant === 0 ? (
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              toast.success(sampleData.saved, {
                id: id + "-success",
                toasterId: id,
              })
            }
          >
            Success notification
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(sampleData.failed, {
                id: id + "-error",
                toasterId: id,
                duration: Infinity,
                action: { label: "Retry", onClick: () => void save() },
              })
            }
          >
            Failure and retry
          </Button>
        </div>
      ) : variant === 1 ? (
        <Button
          className="justify-self-start"
          disabled={busy}
          onClick={() => void save()}
        >
          {busy ? "Saving…" : "Async save notification"}
        </Button>
      ) : (
        <Button
          className="justify-self-start"
          onClick={() =>
            toast(sampleData.deleted, {
              id: id + "-success",
              toasterId: id,
              action: {
                label: "Undo",
                onClick: () => setMessage(sampleData.restored),
              },
            })
          }
        >
          Undo notification
        </Button>
      )}
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
      <NotificationToaster
        id={id}
        theme="system"
        duration={4000}
        containerAriaLabel="Work notifications"
      />
    </div>
  )
}
`,"content-states":`"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContentState } from "@/components/ui/content-state"
import sampleData from "@/sample-data/previews/content-state-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const [done, setDone] = useState(false),
    [busy, setBusy] = useState(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )
  function retry() {
    if (busy) return
    setBusy(true)
    timer.current = setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 350)
  }
  const item = sampleData.states[variant]
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4">
      {done ? (
        <>
          <p
            role="status"
            className="text-sm"
          >
            {sampleData.complete}
          </p>
          <Button
            variant="outline"
            onClick={() => setDone(false)}
          >
            Check again
          </Button>
        </>
      ) : (
        <ContentState
          state={item.state as "empty" | "loading" | "error"}
          title={item.title}
          description={item.description}
          actionLabel={variant === 0 ? "Create the first item" : undefined}
          onAction={variant === 1 ? undefined : retry}
          busy={busy}
        />
      )}
    </div>
  )
}
`,"number-inputs":`"use client"

import { useId, useState } from "react"
import { NumberInput, CurrencyInput } from "@/components/ui/number-input"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import sampleData from "@/sample-data/previews/number-input-example.samples.json"

export default function Example({ variant = 0 }: { variant?: number }) {
  const id = useId(),
    sample = sampleData.values[variant]
  const [value, setValue] = useState<number | null>(sample.value),
    [message, setMessage] = useState("")
  return (
    <form
      className="mx-auto grid w-full max-w-lg min-w-0 gap-4 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setMessage("Submitted value: " + data.get("amount"))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>{sample.label}</FieldLabel>
        {variant === 1 ? (
          <CurrencyInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            min={0}
            max={1000000000}
            required
            aria-describedby={id + "-hint"}
          />
        ) : (
          <NumberInput
            id={id}
            name="amount"
            value={value}
            onValueChange={setValue}
            locale={variant === 2 ? "de-DE" : "en-US"}
            decimals={variant === 0 ? 0 : 2}
            min={0}
            max={variant === 0 ? 100 : 10000}
            step={variant === 0 ? 1 : 0.25}
            required
            aria-describedby={id + "-hint"}
          />
        )}
        <FieldDescription id={id + "-hint"}>
          {sample.description}
        </FieldDescription>
      </Field>
      <p
        role="status"
        className="text-sm"
      >
        Actual numeric value: {value === null ? "None" : String(value)}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
      >
        Check value
      </Button>
      <p
        role="status"
        className="text-sm"
      >
        {message}
      </p>
    </form>
  )
}
`},Y=t;function ls(e,t,n={}){if(e===`workflows`&&t<3)return function(e){let t=[o,s,c][e];if(!t)throw Error(`Unknown workflow example: `+e);let n=a(t,u[e]+`Example.tsx`);return[n[0],{path:`workbench-shared.tsx`,content:l},{path:`WorkbenchField.tsx`,content:ee},{path:`WorkbenchStorageBar.tsx`,content:te},{path:`workbench-document.ts`,content:ne},{path:`workbench-select-value.ts`,content:re},{path:`workbench-example.css`,content:ie},...n.slice(1)]}(t);if(e===`layouts`)return function(e){let t=[ae,f,p,oe,se,ce][e];if(!t)throw Error(`Unknown layout example: `+e);let n=a(t,m[e]+`Example.tsx`);return[n[0],{path:`layout-shared.tsx`,content:le},{path:`LayoutExampleFrame.tsx`,content:ue},{path:`layout-example.css`,content:de},...n.slice(1)]}(t);if(e===`uploads`)return function(e){let t=[et,tt,nt,rt][e];if(!t)throw Error(`Unknown upload example: `+e);let n=a(t,g[e]+`Example.tsx`);return[n[0],{path:`upload-shared.tsx`,content:it},{path:`UploadExampleFrame.tsx`,content:at},{path:`upload-example.css`,content:ot},...n.slice(1)]}(t);if(e===`accordion`)return function(e){let t=[st,ct,lt,ut][e];if(!t)throw Error(`Unknown accordion example: `+e);let n=a(t,H[e]+`Example.tsx`);return[n[0],{path:`accordion-shared.tsx`,content:dt},{path:`AccordionExampleFrame.tsx`,content:en},{path:`accordion-example.css`,content:tn},...n.slice(1)]}(t);if(e===`help`)return function(e){let t=[nn,rn,an,on][e];if(!t)throw Error(`Unknown help example: `+e);let n=a(t,S[e]+`Example.tsx`);return[n[0],{path:`help-shared.tsx`,content:sn},{path:`HelpExampleFrame.tsx`,content:b},{path:`help-example.css`,content:x},...n.slice(1)]}(t);if(e===`panels`)return function(e){let t=[cn,ln,un,dn][e];if(!t)throw Error(`Unknown panel example: `+e);let n=a(t,E[e]+`Example.tsx`);return[n[0],{path:`panel-shared.tsx`,content:er},{path:`PanelExampleFrame.tsx`,content:tr},{path:`panel-example.css`,content:nr},...n.slice(1)]}(t);if(e===`billing`)return function(e){let t=[rr,ir,ar,or,sr][e];if(!t)throw Error(`Unknown billing example: `+e);let n=a(t,k[e]+`Example.tsx`);return[n[0],{path:`billing-shared.tsx`,content:cr},{path:`BillingExampleFrame.tsx`,content:lr},{path:`billing-example.css`,content:ur},...n.slice(1)]}(t);if(e===`feedback`)return function(e){if(e===0)return function(){let e=a(ii,`InlineAlertExample.tsx`);return[e[0],{path:`FeedbackExampleFrame.tsx`,content:M},{path:`feedback-example.css`,content:N},...e.slice(1)]}();let t=[dr,ei,ti,ni][e-1];if(!t)throw Error(`Unknown feedback example: `+e);let n=a(t,P[e]+`Example.tsx`);return[n[0],{path:`feedback-request.ts`,content:ri},{path:`FeedbackExampleFrame.tsx`,content:M},{path:`feedback-example.css`,content:N},...n.slice(1)]}(t);if(e===`navigation`)return function(e){let t=[oi,si,ci,li,ui][e];if(!t)throw Error(`Unknown navigation example: `+e);let n=a(t,L[e]+`Example.tsx`);return[n[0],{path:`navigation-shared.tsx`,content:di},{path:`NavigationExampleFrame.tsx`,content:ea},{path:`navigation-example.css`,content:ta},...n.slice(1)]}(t);if(e===`tables`&&t<3)return io(t,n.compact);if(G(e))return function(e,t){let n={selection:lo,dates:uo,auth:co,forms:so}[e].replace(`variant = 0`,`variant = `+t),r=a(n,{selection:`SelectionExample.tsx`,dates:`DateExample.tsx`,auth:`AuthExample.tsx`,forms:`FormExample.tsx`}[e]);return[r[0],{path:`InputExampleFrame.tsx`,content:es},{path:`input-example.css`,content:ts},...r.slice(1)]}(e,t);if(K(e))return function(e,t){let n=(e===`settings`?ns:rs).replace(`variant = 0`,`variant = `+t),r=a(n,e===`settings`?`SettingsExample.tsx`:`OnboardingExample.tsx`);return[r[0],{path:`WorkflowExampleFrame.tsx`,content:is},{path:`workflow-example.css`,content:as},...r.slice(1)]}(e,t);if(e===`buttons`)return ca(t,n);if(e===`dashboards`)return function(e){return[{path:`DashboardExample.tsx`,content:function(e){return ss.replace(`variant = 0`,`variant = `+e)}(e)},...cs]}(t);if(e in J)return a(J[e].replace(`variant = 0`,`variant = `+t));if(e===`tables`&&t>=3||e===`workflows`&&t===3){let n=i({title:e===`tables`?t===3?`Sticky-header table`:`Multicolumn scrollable table`:`Detailed query and results table`,layout:`stacked`,pageSize:20,readOnly:!1},e===`tables`,t!==3||e===`workflows`);return us(`data-query-workbench`,n)}let r=Y[e+`/`+t];if(!r)throw Error(`Unknown component example: `+e+`/`+t);return r}function r(e,t,n={}){return function(e,t,n){let r=oo[e][t];if(!r)throw Error(`Unknown selected example: ${e}/${t}`);let i=function(e,t,n){let r=v.find(t=>t.id===e);return`"use client"

/** ${r.name} · ${r.variants[t]}
 * ${n}Example.tsxis the entry file for one selected example.
 * When shared logic, frame, CSS, or JSON files are listed, save them together.
 */
`}(e,t,r),q=r+`Example.tsx`,o={forms:{core:`form-shared.tsx`,view:`FormView`,props:`FormViewProps`},auth:{core:`auth-shared.tsx`,view:`AuthView`,props:`AuthViewProps`},settings:{core:`settings-shared.tsx`,view:`SettingsView`,props:`SettingsViewProps`},onboarding:{core:`onboarding-shared.tsx`,view:`OnboardingView`,props:`OnboardingViewProps`},selection:{core:`selection-shared.tsx`,view:`SelectionView`,props:`SelectionViewProps`},dates:{core:`date-shared.tsx`,view:`DateView`,props:`DateViewProps`},dashboards:{core:`dashboard-shared.tsx`,view:`DashboardView`,props:`DashboardViewProps`}}[e];if(!o){let o=ao[e+`/`+t],s=o?o.includes(`@/sample-data/`)?a(o,q):[{path:q,content:o},...n.slice(1)]:n,c=s[0].content,l=[{path:q,content:i+`
`+c.replace(/^"use client"\s*;?\s*/,``).replace(/export default function Example\(/,`export default function ${r}Example(`)},...s.slice(1)];if(l.some(e=>e.path===`sample-data.json`)){let e=r.replace(/[A-Z]/g,(e,t)=>(t?`-`:``)+e.toLowerCase());l=l.map(t=>({path:t.path===`sample-data.json`?e+`.samples.json`:t.path===`sample-data.schema.json`?e+`.schema.json`:t.path,content:t.content.replaceAll(`./sample-data.json`,`./`+e+`.samples.json`)}))}return W(l)}let s=function(e){let t=e.search(/export default function Example\(/);if(t<0)throw Error(`Missing canonical example entry`);return e.slice(0,t).replace(/const modes:\s*AuthMode\[\]\s*=\s*\[[\s\S]*?\]\s*;?\n/g,``).replace(/const reports:\s*readonly Record<string,\s*DashboardData>\[\]\s*=\s*\[[\s\S]*?\]\s*;?\n/g,``)}(n[0].content),c=``,l=`./`+o.core.replace(/\.tsx$/,``);if([`auth`,`forms`,`selection`,`dates`,`dashboards`].includes(e)&&(s=s.replace(/^import (?:sampleData|dashboardSamples) from [^\n]+\n/gm,``)),e===`dashboards`&&(s=s.replace(/^import \{ useState \} from "react"\n/m,``)),e===`forms`){let e=[`workspace`,`invite`,`login`][t],i=[`onCreateWorkspace`,`onInviteMember`,`onLogin`][t];c=`import { FormView, type FormAction, type FormRequestContext, type FormViewProps } from "${l}"
${U(n)}
type Action = Extract<FormAction, { kind: "${e}" }>
type Props = Pick<FormViewProps, "onNotice" | "disabled"${t===2?` | "minPasswordLength"`:``}> & {
  ${i}?: (action: Action, context: FormRequestContext) => Promise<void> | void
}

export default function ${r}Example({ ${i}, ...props }: Props = {}) {
  async function submit(action: FormAction, context: FormRequestContext) {
    if (action.kind === "${e}") await ${i}?.(action, context)
  }
  return (
    <FormView
      {...props}
      mode="${e}"
      initialData={sampleData}
      onAction={${i} ? submit : undefined}
    />
  )
}
export * from "${l}"
`}else if(e===`auth`){let e=[`login`,`signup`,`reset`,`verify`,`social`][t],i=[`onLogin`,`onSignUp`,`onReset`,`onVerify`,`onSocialLogin`][t],q=t>=3,o=t===1?` | "minPasswordLength" | "consentLabel"`:t===3?` | "onResend" | "verificationHint" | "resendCooldownSeconds"`:t===4?` | "providers"`:``;c=`import { AuthView, ${t===3?`AuthActionError, `:``}type AuthAction, type AuthRequestContext, type AuthViewProps } from "${l}"
${q?U(n):``}
type Action = Extract<AuthAction, { kind: "${e}" }>
type Props = Pick<AuthViewProps, "onNotice" | "disabled"${o}> & {
  ${i}?: (action: Action, context: AuthRequestContext) => Promise<void> | void
}

export default function ${r}Example({ ${i}, ...props }: Props = {}) {
  async function submit(action: AuthAction, context: AuthRequestContext) {
    if (action.kind !== "${e}") return
    if (${i}) { await ${i}(action, context); return }
    ${t===3?`if (action.code !== sampleData.demoVerificationCode) throw new AuthActionError("The example verification code does not match.", { code: "Enter the example code shown on screen." })`:`// In-memory example. In a real application, `+i+` Provide a callback.`}
  }
  return (
    <AuthView
      {...props}
      mode="${e}"
      demoMode={!${i}}
      onAction={submit}${t===4?`
      providers={props.providers ?? (onSocialLogin ? [] : sampleData.providers)}`:``}${t===3?`
      onResend={props.onResend ?? (onVerify ? undefined : () => {})}
      resendCooldownSeconds={props.resendCooldownSeconds ?? (onVerify ? 30 : 0)}
      verificationHint={onVerify ? props.verificationHint : \`Example verification code \${sampleData.demoVerificationCode}enter it.\`}`:``}
    />
  )
}
export * from "${l}"
`}else c=e===`settings`||e===`onboarding`?`import { ${o.view}, type ${o.props} } from "${l}"
${U(n)}
type Props = Omit<${o.props}, "variant" | "initialData">

export default function ${r}Example(props: Props = {}) {
  // ${v.find(t=>t.id===e).variants[t]} connects only to this screen.
  return (
    <${o.view}
      {...props}
      variant={${t}}
      initialData={sampleData}
    />
  )
}
export * from "${l}"
`:e===`selection`?`import { useState } from "react"
import { SelectionView } from "${l}"
${U(n)}
export default function ${r}Example({onNotice}:{onNotice?:(message:string)=>void} = {}) {
  const [value,setValue] = useState<string[]>([])
  return (
    <SelectionView
      variant={${t}}
      projects={sampleData.projects}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
export * from "${l}"
`:e===`dates`?`import { useState } from "react"
import { DateView, type DateSelection } from "${l}"
${U(n)}
export default function ${r}Example({onNotice}:{onNotice?:(message:string)=>void} = {}) {
  const [value,setValue] = useState<DateSelection>({from:null,to:null})
  return (
    <DateView
      variant={${t}}
      referenceDate={sampleData.referenceDate}
      value={value}
      onValueChange={setValue}
      onNotice={onNotice}
    />
  )
}
export * from "${l}"
`:`import { useState } from "react"
import { DashboardView } from "${l}"
import dashboardSamples from "./dashboard-samples.json"

export default function ${r}Example() {
  const [period,setPeriod] = useState("30d")
  const [selectedMetricId,setSelectedMetricId] = useState("")
  const report = dashboardSamples.${[`revenue`,`acquisition`,`activity`][t]}
  const data = report[period as keyof typeof report] ?? report["30d"]
  return (
    <DashboardView
      data={data}
      selectedMetricId={selectedMetricId}
      onMetricSelect={setSelectedMetricId}
      onPeriodChange={setPeriod}
    />
  )
}
export * from "${l}"
`;return s=s.replaceAll(n[0].path,o.core).replace(/^"use client"\s*\/\*\*[\s\S]*?\*\//,`"use client"

/** Shared implementation file. Keep it beside the selected screen's entry TSX.
 * Save the shared frame, CSS, and JSON shown on screen together.
 * Reuse the public View components and types below for service integration.
 */`),W([{path:q,content:i+`
`+c},{path:o.core,content:s},...n.slice(1)])}(e,t,ls(e,t,n))}var ds={"input-groups":{components:[`input-group`,`field`],docs:[`input-group`],summary:`Combines icons, buttons, and help into one input group.`,props:[[`align`,`inline-start | inline-end | block-start | block-end`,`Place Addon after the input and use align to set its visual position.`],[`InputGroupInput / Textarea`,`Standard input attributes`,`Preserves ref, labels, error descriptions, and autocomplete.`],[`InputGroupButton`,`Button props`,`The default type is button. Give icon buttons accessible names.`]],recipes:[`Combine a search icon and clear button, restoring focus to the input after clearing.`,`Exposes the visibility button's selected state and hides the password when focus leaves the input area.`,`Displays a character count below multiline input and enforces a length limit.`],integration:`This preview and copied code share the same source. Sample state changes only in memory; connect actual data, persistence, and permissions in your service.`,source:`src/components/examples/InputGroupExample.tsx`},"button-groups":{components:[`button-group`,`button`,`dropdown-menu`],docs:[`button-group`],summary:`Organizes the borders and spacing of related actions together.`,props:[[`orientation`,`horizontal | vertical`,`Groups action buttons horizontally or vertically.`],[`aria-label`,`String`,`Explains the group's purpose. Use Tab to reach each button.`],[`Button / Text / Separator`,`Composition elements`,`Use Toggle Group for status selection.`]],recipes:[`Groups Previous/Next buttons and disables actions at the first/last page.`,`A vertical group shows zoom controls and the current value.`,`Combines a primary Save action with alternate save actions and restores focus after Escape.`],integration:`This preview and copied code share the same source. Sample state changes only in memory; connect actual data, persistence, and permissions in your service.`,source:`src/components/examples/ButtonGroupExample.tsx`},sliders:{components:[`slider`,`button`],docs:[`slider`],summary:`Adjust the value and range with the keyboard or pointer.`,props:[[`value / defaultValue`,`number[]`,`A single value uses one element; a range uses a two-element array.`],[`onValueChange / onValueCommit`,`Function`,`Connect changing values and committed values separately.`],[`thumbLabels / disabled / orientation`,`Name array / boolean / orientation`,`Sets each handle's name, lock state, and orientation.`]],recipes:[`Adjusts a value with one handle and reports committed changes separately.`,`Name the handles Minimum and Maximum and maintain a minimum gap.`,`Try vertical orientation and locked controls.`],integration:`This preview and copied code share the same source. Sample state changes only in memory; connect actual data, persistence, and permissions in your service.`,source:`src/components/examples/SliderExample.tsx`},"toggle-groups":{components:[`toggle-group`],docs:[`toggle-group`],summary:`Clearly represents single and multiple selection states.`,props:[[`type / value / onValueChange`,`single or multiple`,`A single value is a string; multiple values are a string array.`],[`variant / size / spacing`,`Appearance / Size / Spacing`,`spacing=0 creates a connected group. Default spacing is 2.`],[`orientation / disabled`,`Orientation / boolean`,`Preserves Radix keyboard navigation and selection state.`]],recipes:[`Controls a single selection and rejects an empty value to preserve one alignment.`,`Toggle bold, italic, and underline independently.`,`Check vertical navigation and skipping disabled items.`],integration:`This preview and copied code share the same source. Sample state changes only in memory; connect actual data, persistence, and permissions in your service.`,source:`src/components/examples/ToggleGroupExample.tsx`},"form-feedback":{components:[`form-feedback`,`field`,`input`,`button`],docs:[`field`],summary:`Connects field validation, save failures, and retry.`,props:[[`FieldSet / FieldLegend / FieldContent`,`Official Field composition API`,`Creates meaningful field groups, legends, and content.`],[`Field orientation`,`vertical | horizontal | responsive`,`Provides a horizontal layout or a responsive arrangement based on container width.`],[`FieldError errors / children`,`Message list / ReactNode`,`Supports schema error lists and existing child error messages.`],[`onSave`,`(value) => Promise<void> | void`,`Resolve after the actual save succeeds; throw/reject on failure.`],[`FieldError / aria-describedby`,`Errors and IDs`,`Connect each error message to its field and focus the first error.`],[`FormFeedback`,`tone / onRetry / onDismiss / busy`,`Announces success as status and errors as alert. Duplicate requests are blocked while pending.`]],recipes:[`Validates empty fields and invalid email, then focuses the first error.`,`An in-memory example where only the first save fails. Tests retained input, retry, and duplicate-request blocking.`,`Displays read-only input together with save restrictions.`],integration:`This preview and copied code share the same source. Sample state changes only in memory; connect actual data, persistence, and permissions in your service.`,source:`src/components/examples/FormFeedbackExample.tsx`},"search-selects":{components:[`search-select`,`field`,`button`],docs:[`combobox`],summary:`Connect searchable single/multiple selection to your asynchronous search handler.`,props:[[`value / onValueChange`,`string | null or string[]`,`Use multiple to distinguish single-selection and multiselection contracts.`],[`options / loadOptions`,`Options array / (query, signal) => Promise`,`Provide labeled choices. Your application owns APIs and authentication and must connect signal to the transport.`],[`label / id / aria-describedby`,`Accessible names and IDs`,`Connect field labels and help text.`],[`disabled / option.disabled`,`boolean`,`Restricts selection of all items or individual items.`]],recipes:[`Search text, then choose a single value using arrow keys and Enter.`,`Continue selecting multiple values, then reset with Clear selection.`,`Simulates delay, failure, retry, and cancellation using in-memory callbacks.`],integration:`The preview and copied code share the same source. JSON contains sample data; connect persistence, permissions, and APIs through your service callbacks.`,source:`src/components/examples/SearchSelectExample.tsx`},notifications:{components:[`notification-toaster`,`button`],docs:[`sonner`],summary:`Connect notification queues, dismissal, retry, and undo.`,props:[[`NotificationToaster`,`Sonner ToasterProps`,`Place once in the real app and pass the application's theme. Demos use independent IDs.`],[`toast / toast.success / toast.error`,`Message, options`,`Sets error/success messages, action buttons, and display duration.`],[`id / toasterId`,`String`,`Update a pending notification with the result of the same request to reduce duplicates.`]],recipes:[`Test retry in success and persistent-error notifications.`,`Updates the pending notification to completion using the same ID.`,`Your application restores the previous state when Undo is pressed.`],integration:`The preview and copied code share the same source. JSON contains sample data; connect persistence, permissions, and APIs through your service callbacks.`,source:`src/components/examples/NotificationExample.tsx`},"content-states":{components:[`content-state`,`button`],docs:[`empty`],summary:`Shared empty, loading, and error states for data screens.`,props:[[`state`,`empty | loading | error`,`Clearly separates empty, loading, and failure states.`],[`title / description`,`ReactNode`,`Explains the state and actions available to the user.`],[`onAction / busy`,`Callback / boolean`,`Connect initial creation and retry, locking duplicate actions.`]],recipes:[`Connect a create action when no initial records exist.`,`Shows a skeleton and loading announcement.`,`Display errors and retry using the shared FormFeedback.`],integration:`The preview and copied code share the same source. JSON contains sample data; connect persistence, permissions, and APIs through your service callbacks.`,source:`src/components/examples/ContentStateExample.tsx`},"number-inputs":{components:[`number-input`,`field`,`button`],docs:[`input-group`],summary:`Separates display text from the numeric value and validates range/decimal places.`,props:[[`value / onValueChange`,`number | null / callback`,`Separates draft text from its numeric value. Only valid input reaches the callback.`],[`locale / currency / decimals`,`ko-KR | en-US | de-DE / ISO currency / 0–6`,`Displays grouping, decimal separators, and currency. Exceeding the configured decimal places produces an error.`],[`min / max / step`,`number`,`Sets the range and keyboard/button increment.`],[`name / required / onInvalidChange`,`Standard form contract / callback`,`FormData receives a numeric string. An invalid draft blocks native form submission; direct save callbacks should also check the error state.`]],recipes:[`Try the 0–100 range, increment/decrement buttons, and arrow keys.`,`Compare the KRW display with the underlying numeric value.`,`Try comma decimals, dot grouping, and two decimal places in German formatting.`],integration:`The preview and copied code share the same source. JSON contains sample data; connect persistence, permissions, and APIs through your service callbacks.`,source:`src/components/examples/NumberInputExample.tsx`}},X=[[`open / onOpenChange`,`boolean / function`,`The parent manages open state.`],[`Trigger asChild`,`boolean`,`Uses an existing button as the trigger without nesting buttons.`],[`Title / Description`,`String`,`Includes a title and description and restores focus to the opening button on close.`]],Z={...ds,buttons:{components:[`button`,`form-feedback`],docs:[`button`],summary:`Use the selected button TSX with button-shared.tsx, ButtonExampleFrame.tsx, and button-example.css. The same source as the preview provides size, label, loading, completion, failure, and retry.`,props:[[`variant`,`default | secondary | outline | ghost | link | destructive`,`Sets emphasis and the appearance of destructive actions.`],[`size`,`sm | default | lg | icon`,`Provide aria-label for icon-only controls.`],[`disabled / asChild`,`boolean`,`Compose with a disabled control or real link. Specify type explicitly inside forms.`]],recipes:[`Default is for primary save and create actions.`,`Secondary is for the second action on the same screen.`,`Outline is for secondary actions that need a visible border.`,`Use ghost for lower emphasis, such as in toolbars.`,`The link variant changes appearance. Use asChild and an anchor for real navigation.`,`Destructive is for actions difficult to undo, such as deletion. Connect a separate confirmation flow.`],integration:`Connect onAction to primary/context operations in your application. Without a handler, this is an in-memory demo. It prevents duplicate execution while pending and displays safe ButtonActionError messages. Retry reruns the failed action. Unmounting or disabling cancels the signal; your service must honor it to cancel the actual request. The danger variant is visual only; your application must provide confirmation before real deletion.`,source:`src/components/examples/ButtonExample.tsx · button-shared.tsx`},forms:{components:[`input`,`button`,`switch`,`select`,`field`,`input-group`,`form-feedback`],docs:[`input`,`select`,`field`,`input-group`],summary:`Keep the selected form TSX, form-shared.tsx, InputExampleFrame.tsx, input-example.css, and sample JSON in the same folder. The shared frame and dedicated CSS are required.`,props:[[`FormView.initialData`,`FormSample`,`Initial sample JSON and invitation roles. Later data updates do not overwrite input; reset explicitly with key.`]],recipes:[`Enter a workspace name, email, and update preference.`,`Choose the invitation email and role using the shared Select.`,`Enter email and password. The preview performs no real authentication.`],integration:`Connect the request required by onCreateWorkspace/onInviteMember/onLogin, or use shared FormView initialData/onAction. Requests receive signal. Pass only user-safe errors through FormActionError and revalidate authorization on the server. Normal input survives switching; passwords are cleared on switch/success. Failed input is retained for retry.`,source:`src/components/examples/FormExample.tsx`},tables:{components:[`table`,`input`,`button`,`checkbox`],docs:[`table`,`data-table`,`checkbox`],summary:`Table provides presentation. Manage search, sorting, selection, and pagination separately; TanStack Table is an option for complex datasets.`,props:[[`data / columns`,`Application data`,`Identify rows with unique IDs; do not use their screen order as an ID.`],[`query / sort / page`,`Status`,`Reset to the first page when search or sorting changes.`],[`selection / aria-sort`,`Row ID / status`,`Selection can persist across pages, and sorting state is exposed to assistive technology.`]],recipes:[`Shows team-member names, roles, and statuses.`,`Invoice amounts use numeric values and currency formatting.`,`Filter projects by owner and status.`,`Limits table height and sticks thead within internal scrolling. Uses the installable query block with showFilters=false.`,`Scroll across 11 data columns plus the selection column. Try column visibility, sorting, page selection, and CSV export.`],integration:`Small examples use direct state. When adding server pagination, handle total count, sorting, and search consistently on the server. Follow TanStack guidance for large datasets.`,source:`src/App.tsx · TableDemo`},dashboards:{components:[`card`,`button`,`select`],docs:[`card`,`chart`,`select`],summary:`Displays revenue, acquisition, and activity using the same implementation as the installable overview-dashboard. Preview and copied code share the same source; import sample JSON from a separate file. Single-file code is an optional convenience.`,props:[[`data`,`DashboardData`,`A JSON response for one report and period. Pass metric values as numbers.`],[`selectedMetricId / onMetricSelect`,`string / (id) => void`,`Displays the selected metric's time series.`],[`onPeriodChange`,`(period) => void`,`Query period data in your application and update data.`],[`loading / error / onRetry`,`boolean / string / function`,`Connect loading, errors, and retry to application state.`],[`currency / suffix / decimals`,`Metric display settings`,`Set a currency such as KRW, a percentage suffix, and the number of decimal places.`]],recipes:[`Displays revenue, paying customers, and average customer revenue for the selected period.`,`Displays total visitors, signups, and conversion rate.`,`Displays active users, completed tasks, and engagement rate.`],integration:`Pass validated JSON to DashboardView's data prop. Your application owns queries, persistence, and authentication. Sample time series use a relative trend index and do not call a real statistics API. The usage guide includes the JSON Schema.`,source:`src/components/examples/DashboardExample.tsx · dashboard-samples.json · src/components/saas-ui-lab/overview-dashboard.tsx`},navigation:{components:[`tabs`,`button`,`command`,`dropdown-menu`],docs:[`tabs`,`sidebar`,`command`,`dropdown-menu`,`pagination`,`breadcrumb`],summary:`Tabs, menus, and command search have different roles. Command search uses the official Command's filtering, arrow navigation, and active-item behavior.`,props:[[`value / onValueChange`,`string / function`,`Connect the selected Tabs value to its content.`],[`CommandItem onSelect`,`Function`,`Connect the handler that executes a selected command.`],[`aria-current`,`page`,`Apply only to the current route/page; connect navigation to real URLs or a router.`]],recipes:[`Preserve menu names even when collapsed to icons. The installable sidebar provides detailed configuration.`,`Connect workspace switching to DropdownMenu selection events.`,`Tabs are related panels navigated with arrow keys.`,`Command search combines CommandDialog, CommandInput, CommandList, and CommandItem.`,`Breadcrumbs and pagination provide navigation names, current-page indication, and previous/next disabled states.`],integration:`Internal demo menus change screen state. Synchronize them with routes and browser history in a real application.`,source:`src/components/demos/NavigationDemo.tsx`},feedback:{components:[`alert`,`alert-dialog`,`dialog`,`button`,`card`],docs:[`alert`,`alert-dialog`,`skeleton`,`empty`],summary:`Use Alert for information, AlertDialog for deletion confirmation requiring a response, and Skeleton for visual loading placeholders.`,props:[...X,[`role / aria-live`,`alert | status`,`Separates urgent errors from ordinary completion announcements and avoids reading the same message twice.`]],recipes:[`Distinguishes success, error, warning, and information through text as well as appearance.`,`Deletion confirmation initially focuses Cancel and does not change data before confirmation.`,`Manages read state and the unread filter.`,`Empty states offer the next action and a way to add the first item.`,`Distinguishes loading, failure, retry, and success.`],integration:`Skeleton is decorative; announce loading separately. Close an asynchronous deletion dialog only after success; keep the dialog and error on failure.`,source:`src/components/demos/FeedbackDemo.tsx`},auth:{components:[`input`,`button`,`checkbox`,`field`,`input-group`,`form-feedback`,`content-state`],docs:[`input`,`field`,`input-group`],summary:`The five authentication examples share AuthView between previews and copied code. Keep AuthExample.tsx, InputExampleFrame.tsx, input-example.css, and sample JSON in the same folder. JSON Schema is optional.`,props:[[`mode`,`login | signup | reset | verify | social`,`Authentication screen type. Changing it cancels the previous request and resets input, errors, and completion state.`],[`onAction`,`(action, {signal}) => Promise<void> | void`,`Your application owns real authentication. Provider IDs and form values are passed by action.kind; sensitive inputs are cleared after success.`],[`onResend / resendCooldownSeconds`,`Function / number`,`Connects code resending and UI cooldown. The default is 30 seconds and does not replace server rate limiting.`],[`providers / disabled`,`AuthProvider[] / boolean`,`Provides social providers and disabled state, including an empty-provider state.`],[`minPasswordLength / consentLabel`,`number / ReactNode`,`Change the minimum signup password length (8–128) and terms guidance. Existing-account login is validated by the server.`],[`AuthActionError`,`Error + fieldErrors`,`Explicitly pass only user-safe messages. Do not expose details of ordinary server exceptions.`]],recipes:[`Provides email login, password visibility, and resubmission after failure.`,`Validates name, email, signup password, and consent, then focuses the first error.`,`Provides a reset-request completion message that does not reveal whether an account exists.`,`Validate the six digits in your application and connect resend/cooldown behavior. The sample wrapper alone checks the example code.`,`Pass a stable provider ID to your application. The service owns actual OAuth navigation and session establishment.`],integration:`Connect onLogin/onSignUp/onReset/onVerify/onSocialLogin in the entry TSX, or pass mode/onAction directly to shared AuthView. Branch on login/signup/reset/verify/social action.kind and forward signal to fetch. Your application owns server authentication, authorization, code verification, CSRF, sessions, OAuth redirects, rate limits, and post-success navigation. Pass only user-facing failures through AuthActionError; failed input is retained. onNotice receives no credentials. demoVerificationCode is a public sample, never a basis for real authentication.`,source:`src/components/examples/AuthExample.tsx`},onboarding:{components:[`button`,`input`,`checkbox`,`progress`,`field`,`radio-group`,`toggle-group`,`content-state`,`select`,`form-feedback`],docs:[`checkbox`,`progress`,`input`],summary:`Distinguishes checklist and step states while preserving input when going back. Progress values are exposed to assistive technology.`,props:[[`initialData`,`OnboardingData`,`Provide checklist items, team types, workspaces, interests, and initial selections. Keep item IDs stable.`],[`onComplete`,`(action: OnboardingAction) => Promise<void> | void`,`Connect checklist/wizard/workspace/interests/continue/start-project. Throw on failure and retain the current step, input, and selection.`],[`onNotice / readOnly`,`Notice callback / boolean`,`Connect external notifications and input locking. Defaults use browser memory only.`],[`key`,`User/workspace identifier`,`Start a fresh instance with a new key when changing the user or initial workspace.`],[`Required accompanying files`,`Main TSX + WorkflowExampleFrame.tsx + workflow-example.css + JSON`,`Save together in the same folder. The shared frame imports its dedicated CSS; JSON Schema is optional.`]],recipes:[`Calculates checklist completion/progress and reports final completion through a callback.`,`Preserves input across steps and awaits the completion callback after final review.`,`Choose a workspace with a radio group and display progress after success.`,`Select multiple interests and complete when at least one is selected.`,`Moves from completion to the first project's empty state and connects the start callback.`],integration:`The preview and copied code share the same executable source. Save the main TSX, WorkflowExampleFrame.tsx, workflow-example.css, and sample JSON together from the Files tab. The frame imports its dedicated CSS. Connect initialData and persistence/completion callbacks; real APIs, authorization, and storage are not included. Change key when the account/workspace changes to start a fresh instance.`,source:`src/components/examples/OnboardingExample.tsx`},settings:{components:[`button`,`input`,`textarea`,`switch`,`avatar`,`field`,`toggle-group`,`content-state`,`dialog`,`select`,`form-feedback`],docs:[`input`,`switch`,`avatar`],summary:`Separates saved values from edited values. Cancel restores the baseline; server errors preserve edits.`,props:[[`initialData`,`SettingsData`,`Initial data for profile, notifications, members, roles, and appearance. Replace sample JSON or supply application data.`],[`onSave`,`(change: SettingsChange) => Promise<void> | void`,`Connect profile/notifications/appearance/invite/role/remove requests. Throw on failure and preserve input.`],[`onNotice / readOnly`,`Notice callback / boolean`,`Connect external notices and edit locking. Validate permissions separately on the server.`],[`key`,`User/account identifier`,`Change key when the account changes so a previous user's draft cannot leak into the new instance.`],[`Required accompanying files`,`Main TSX + WorkflowExampleFrame.tsx + workflow-example.css + JSON`,`Save together in the same folder. The shared frame imports its dedicated CSS; JSON Schema is optional.`]],recipes:[`Try profile validation, save, cancel, failure, and retry.`,`Preserves channel selection and displays a result after the save callback succeeds.`,`Invite members, change roles, confirm removal, and retry failed operations.`,`Preview available actions using the role-permission mapping in JSON. Real authorization remains the application server's responsibility.`,`Changes and saves the sample's light/dark mode and density. This is separate from the site's global theme.`],integration:`The preview and copied code share the same executable source. Save the main TSX, WorkflowExampleFrame.tsx, workflow-example.css, and sample JSON together from the Files tab. The frame imports its dedicated CSS. Connect initialData and persistence/completion callbacks; real APIs, authorization, and storage are not included. Change key when the account/workspace changes to start a fresh instance.`,source:`src/components/examples/SettingsExample.tsx`},billing:{components:[`button`,`badge`,`progress`,`select`,`label`,`toggle-group`,`radio-group`,`alert-dialog`,`form-feedback`],docs:[`button`,`select`,`progress`,`alert-dialog`,`radio-group`],summary:`The five billing screens share their source with the preview and supplied code. Keep the selected TSX, billing-shared.tsx, BillingExampleFrame.tsx, dedicated CSS, and sample JSON together.`,props:[[`plans / meters / invoices / methods`,`Example-specific data arrays`,`Supply plans, usage, invoices, and payment methods from your application.`],[`accountKey / disabled`,`string / boolean`,`Connect account changes, request cancellation, and UI locking.`],[`Example-specific handlers`,`Function and signal`,`Connect selection, changes, limit requests, downloads, and payment-method handling in your application.`]],recipes:[`Distinguish monthly/annual pricing from the actual billed amount.`,`Keeps plan changes as a preview until confirmed.`,`Displays current usage together with the total allowance.`,`Your application must authorize invoice downloads.`,`The payment-method demo does not process real payments.`],integration:`The five supplied examples share the preview's source. Connect service requests in the appropriate handlers; validate real pricing, taxes, subscription renewals, and access on the server. Card numbers and security codes belong in the payment provider's secure input flow.`,source:`src/components/demos/BillingDemo.tsx and the selected examples source`},selection:{components:[`select`,`search-select`,`button`,`field`],docs:[`select`,`combobox`,`field`],summary:`The preview and copied code share SelectionView. Keep SelectionExample.tsx, InputExampleFrame.tsx, input-example.css, and sample JSON in the same folder. JSON Schema is optional.`,props:[[`projects`,`SelectionProject[]`,`Services with id, name, detail, and disabled. Retain the selected item during remote search to preserve its label.`],[`value / onValueChange`,`string[] / function`,`Your application controls selected IDs. Single mode uses the first ID; multiple mode uses the full array.`],[`loadProjects`,`(query, signal) => Promise<SelectionProject[]>`,`Optional. Forward signal to your search API and stabilize the function with useCallback.`],[`disabled / onNotice`,`boolean / function`,`Connect read restrictions and selection guidance. Persistence and authentication belong to your application.`]],recipes:[`Select or clear one project using the basic Select.`,`Search project and team names using the shared SearchSelect.`,`Supports multiple projects, individual tag removal, and clearing all.`,`Clear the search from the initially empty results and select again.`],integration:`Connect projects, value, and onValueChange to SelectionView. For remote search, use loadProjects; SearchSelect handles loading, errors, retries, and cancellation of previous requests. Keep a selected record available to preserve its label. Handle confirmation that can fail in a separate application form while keeping the selection draft.`,source:`src/components/examples/SelectionExample.tsx`},dates:{components:[`calendar`,`popover`,`button`,`form-feedback`],docs:[`calendar`,`date-picker`],summary:`The preview and copied code share DateView. Keep DateExample.tsx, InputExampleFrame.tsx, input-example.css, and sample JSON in the same folder. JSON Schema is optional.`,props:[[`referenceDate`,`YYYY-MM-DD`,`Provide the reference date in your service's time zone. The default example uses the fixed date in JSON.`],[`value / onValueChange`,`DateSelection / function`,`Controls {from,to} date strings or null. In single mode, to is null. Incomplete ranges are reported too.`],[`disabled`,`boolean`,`Disables the calendar, quick ranges, and reset.`],[`onNotice`,`Function`,`Connect quick-range selection messages to your application's notifications.`]],recipes:[`Select or clear a single date with the shared Calendar.`,`Supports both range endpoints, incomplete ranges, and same-day ranges.`,`Dates before the reference date and weekends cannot be selected.`,`Last 7/30/90 days includes both endpoints.`],integration:`Connect value, onValueChange, and referenceDate to DateView. Store date-only values as YYYY-MM-DD without shifting the date through UTC conversion. Calculate the reference date in your service's time zone. A new key resets the displayed month and search UI when the account or reference date changes. Your application owns persistence and booking-conflict validation.`,source:`src/components/examples/DateExample.tsx`},panels:{components:[`sheet`,`drawer`,`button`,`input`,`checkbox`],docs:[`sheet`,`drawer`,`dialog`],summary:`Sheet is a side panel; Drawer is a mobile bottom panel. Draft edits do not change the original until saved.`,props:[...X,[`side`,`left | right | top | bottom`,`Sets the Sheet position. Provide a scroll region for long content.`]],recipes:[`The details panel provides a title, description, and close button.`,`The editing sheet separates Save and Cancel.`,`The filter sheet separates applied criteria from the draft.`,`The bottom Drawer supports target adjustment, cancellation, and focus restoration.`],integration:`Keep the panel open if the real save API fails. Connect application departure protection for unsaved edits.`,source:`src/components/demos/PanelDemo.tsx`},help:{components:[`tooltip`,`popover`,`button`,`switch`,`avatar`],docs:[`tooltip`,`popover`,`hover-card`],summary:`Use Tooltip for short supporting text and Popover for content users click to read or edit. The current member card uses a touch-accessible Popover.`,props:[[`TooltipProvider delayDuration`,`number · ms`,`Sets the hover delay. Help is also available on keyboard focus.`],...X],recipes:[`Give the icon control its own aria-label; do not rely on Tooltip alone for its name.`,`Metric explanations use a clickable Popover.`,`Keeps draft settings separate from applied values.`,`Member cards open by click to support keyboard and touch users.`],integration:`Do not put interactive inputs or links inside Tooltip. Provide essential information in the main content too.`,source:`src/components/demos/HelpDemo.tsx`},accordion:{components:[`accordion`,`button`,`input`,`switch`],docs:[`accordion`,`collapsible`],summary:`Distinguish single from multiple expansion and use the corresponding state type.`,props:[[`type`,`single | multiple`,`single accepts string state; multiple accepts string[] state.`],[`collapsible / defaultValue`,`boolean / string or string[]`,`Controls collapsibility and initial opening in single mode.`],[`value / onValueChange`,`string or string[] / function`,`Use instead of defaultValue in controlled mode.`]],recipes:[`Single expansion opens one item at a time; press again to close.`,`Multiple expanded items open and close independently.`,`Set initial expansion through value or defaultValue.`,`Closing a settings group preserves input in parent state.`],integration:`If an error is inside a collapsed region, expand it and focus the invalid input.`,source:`src/components/demos/AccordionDemo.tsx`},uploads:{components:[`input`,`button`],docs:[`input`],summary:`File input and drag-and-drop are custom local examples, not a shadcn component providing server uploads or an upload service.`,props:[[`type / accept / multiple`,`file / extension / boolean`,`File-picker constraints. They do not replace server validation.`],[`files / errors / busy`,`Status`,`Validates count, formats, and size and prevents duplicate processing while reading.`],[`preview / cleanup`,`Object URL or FileReader`,`Releases image-preview memory and identifies the file by name.`]],recipes:[`Single-file mode retains at most one file.`,`Multiple-file mode manages up to five files.`,`Images are previewed locally only.`,`Explains size/format errors and lets users choose a valid file again.`],integration:`For real uploads, connect server file validation, authorization, cancellation, and progress. The copied example is a minimal filename-list implementation.`,source:`src/components/demos/UploadDemo.tsx`},layouts:{components:[`sidebar`,`sheet`,`button`,`input`,`card`],docs:[`sidebar`,`navigation-menu`,`resizable`],summary:`The six layouts are self-contained examples. Use the installable sidebar to extend menus, widths, and collapsing on top of the official Sidebar component.`,props:[[`navigation / groups`,`Menu / group array`,`Your application manages the current menu and actual URLs.`],[`side / variant / collapsible`,`Position / Variant / Collapse`,`Detailed props and complete examples are in the installable sidebar's usage guide.`],[`children / actions / footer`,`ReactNode`,`Replace the content, header, and footer regions.`]],recipes:[`The left-sidebar layout separates navigation from content.`,`The top-menu layout wraps its horizontal menu on small screens.`,`Icon-rail and submenu layouts retain labels and current-menu state.`,`List/detail layouts connect the selected row to the detail state.`,`The centered layout emphasizes content width and essential actions.`,`The split layout stacks vertically on mobile.`],integration:`Separate layout choices from workflow state. Connect the official Resizable separately if drag resizing is needed.`,source:`src/components/demos/LayoutDemo.tsx`},workflows:{components:[`table`,`dialog`,`sheet`,`tabs`,`input`,`button`,`checkbox`,`select`,`switch`,`card`],docs:[`data-table`,`dialog`,`sheet`,`tabs`],summary:`Project, customer, and team screens are custom workflows composed from basic UI. Installable lists receive your data and callbacks.`,props:[[`items / onSave / onDelete`,`Array / async callback`,`Update parent data only after request success. Throw on failure.`],[`readOnly / loading / error / onRetry`,`State / callback`,`Distinguishes permissions, loading, errors, and retry.`],[`onDirtyChange`,`Function`,`Connect edited input to the application's page-departure confirmation.`]],recipes:[`Projects provide search, selection, details, editing, save failures, and bulk operations.`,`Connect the customer list to details and status.`,`Team settings preserve inputs across tabs and provide save/cancel.`,`Edit period, owner, status, radio, and checkbox filters, then click Search to apply them. Fixed-header multicolumn results and export are available as an installable block.`],integration:`Library demos use browser storage, the real local workspace uses a server database, and installed blocks use application-owned data.`,source:`src/components/demos/WorkbenchDemo.tsx`}};function Q(e,t){return e===`dashboards`?`overview-dashboard`:e===`tables`&&t>=3||e===`workflows`&&t===3?`data-query-workbench`:void 0}function $(e,t){return e===`workflows`&&t<3?d(t).components:e===`layouts`?h(t).components:e===`uploads`?_(t).components:e===`accordion`?y(t).components:e===`help`?T(t).components:e===`panels`?O(t).components:e===`billing`?j(t).components:e===`feedback`?I(t).components:e===`navigation`?z(t).components:e===`tables`&&t<3?V(t).components:Z[e].components}function ec(e,t,n){let r=Q(e,t);return`npx `+os+` add `+(r??$(e,t).join(` `))}export{_,r as a,G as c,z as d,I as f,y as g,T as h,Z as i,e as l,O as m,$ as n,n as o,j as p,Q as r,K as s,ec as t,V as u,h as v,d as y};