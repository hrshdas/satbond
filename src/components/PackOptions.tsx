import { useId, useState } from "react"
import { productEnquiry, type Choice } from "./WhatsApp"

export type PackProps = {
  choices: Record<string, Choice>
  onChoice: (name: string, choice: Choice) => void
}

export default function PackOptions({name,packs,choices,onChoice,dark=false}:PackProps & {name:string; packs?:string[]; dark?:boolean}) {
  const id=useId()
  const choice=choices[name] ?? {pack:packs?.[0], quantity:1}
  const {quantity,pack}=choice
  const [editing,setEditing]=useState<string|null>(null)
  function setQuantity(value:number){
    if(Number.isSafeInteger(value) && value>=1) onChoice(name,{...choice,quantity:value})
  }
  return <>
    {packs ? <fieldset className="min-w-0">
      <legend className="mb-2 text-xs font-bold uppercase tracking-wider">Available sizes</legend>
      <div className="flex flex-wrap gap-2">
        {packs.map(size=><label key={size} className="cursor-pointer">
          <input type="radio" className="peer sr-only" name={id} value={size} checked={size===pack} onChange={()=>onChoice(name,{...choice,pack:size})}/>
          <span className="flex min-h-11 items-center rounded-lg border border-navy/20 px-3 text-sm font-semibold transition-colors hover:border-navy peer-checked:border-brand-yellow peer-checked:bg-brand-yellow peer-checked:text-navy-deep peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">{size}</span>
        </label>)}
      </div>
    </fieldset> : <p className="text-sm">Ask about available sizes on WhatsApp.</p>}
    <div className="flex flex-wrap items-center gap-3">
      <label className="text-xs font-bold uppercase tracking-wider" htmlFor={id}>Quantity</label>
      <div className="flex items-center rounded-lg border border-navy/20 bg-white text-navy">
        <button type="button" aria-label="Decrease quantity" disabled={quantity===1} className="size-11 cursor-pointer rounded-lg text-xl hover:bg-soft-bg disabled:cursor-default disabled:opacity-30" onClick={()=>setQuantity(quantity-1)}>−</button>
        <input id={id} inputMode="numeric" type="text" className="h-10 w-16 border-x border-navy/10 text-center text-base font-bold tabular-nums" value={editing??quantity}
          onFocus={e=>e.currentTarget.select()}
          onChange={e=>{
            const value=e.target.value
            if(!/^\d*$/.test(value)||!Number.isSafeInteger(Number(value)))return
            setEditing(value)
            setQuantity(Number(value))
          }}
          onBlur={()=>setEditing(null)}
          onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}}/>
        <button type="button" aria-label="Increase quantity" className="size-11 cursor-pointer rounded-lg text-xl hover:bg-soft-bg" onClick={()=>setQuantity(quantity+1)}>+</button>
      </div>
    </div>
    <a className={dark?'btn-yellow self-start':'btn-primary self-start'} href={productEnquiry(name,choice)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp ↗</a>
  </>
}
