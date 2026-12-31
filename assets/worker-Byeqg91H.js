`Suspending`in WebAssembly&&`promising`in WebAssembly||(Object.defineProperty(globalThis,"window",{value:globalThis,configurable:!0}),Object.defineProperty(globalThis,"WorkerGlobalScope",{value:void 0,configurable:!0}));let e;e=`Suspending`in WebAssembly&&`promising`in WebAssembly?(await import(`./Luau.Web.JSPI-C-wYUdln.js`)).default:(await import(`./Luau.Web.Asyncify-pTj7VgCQ.js`)).default;var t={LUA_VALUE:Symbol(`LuaValue`),JS_VALUE:Symbol(`JsValue`),JS_MUTABLE:Symbol(`JsMutable`),JS_INDEXABLE:Symbol(`JsIndexable`),securityTransmitList:/* @__PURE__ */ new Map,options:/* @__PURE__ */ new Map([[`LUA_IMPLICIT_ARRAYS_TO_JS_ARRAYS`,!0]]),states:[]},n=!1,r=null;async function i(){return r||(n?!0:r=(async()=>{let r=await e(t);return Object.assign(t,r),n=!0,!0})())}var a=class extends Error{constructor(e){super(e),this.name=`CompileError`}};function o(e){let n=t.states[e]?.pendingCalls??0;n>=1&&t.fprintwarn(`${n} lua call${n==1?``:`s`} still running while closing, did you forget to await a call?`)}const s=typeof FinalizationRegistry==`function`?new FinalizationRegistry(e=>{try{o(e)}catch{}}):null;try{typeof process<`u`&&typeof process.on==`function`&&process.on(`exit`,()=>{try{for(let e=0;e<t.states.length;e++)t.states[e]&&o(e)}catch{}})}catch{}var c=class e{static async createAsync(n){await i();let r=new e;if(r.state=await t._makeLuaState(r.stateIdx),r.env=t.states[r.stateIdx].env,n)for(let[e,i]of Object.entries(n))r.env.set(e,i,!0)||t.fprintwarn(`illegal state: lua globals key ${e} wasn't set`);return r}constructor(){if(!n)throw Error(`Luau not initialized. Use LuauState.createAsync() instead of new LuauState()`);t.states=t.states||[],this.stateIdx=t.states.length+1,t.states[this.stateIdx]={},t.states[this.stateIdx].luaValueCache=/* @__PURE__ */ new Map,t.states[this.stateIdx].jsValueCache=/* @__PURE__ */ new Map,t.states[this.stateIdx].jsValueReverse=/* @__PURE__ */ new Map,t.states[this.stateIdx].transactionData=[],t.states[this.stateIdx].nextJSRef=-1,t.states[this.stateIdx].nextTXKey=0,this.destroyed=!1,this.state=null,this.env=null,s?.register(this,this.stateIdx,this)}getValue(e){if(this.destroyed)throw new t.GlueError(`Cannot use destroyed Luau state`);var n=t._getLuaValue(this.state,e),r=null;try{r=JSON.parse(t.states[this.stateIdx].transactionData[n])}catch{}return t.luauToJsValue(this.stateIdx,this.state,r)}makeTransaction(e){if(this.destroyed)throw new t.GlueError(`Cannot use destroyed Luau state`);let n=t.states[this.stateIdx].nextTXKey++;return t.states[this.stateIdx].transactionData[n]=e,n}loadstring(e,n=`LuauWeb`,r=!1){if(this.destroyed)throw new t.GlueError(`Cannot use destroyed Luau state`);if(t._luauLoad(this.state,this.makeTransaction(e),this.makeTransaction(n))!=0){let e=this.getValue(-1);if(r)throw new a(e);return e}return this.getValue(-1)}destroy(){if(this.destroyed)throw new t.GlueError(`Cannot use destroyed Luau state`);let e=t.states[this.stateIdx]?.pendingCalls??0;e>0&&t.fprintwarn(`destroying a state with ${e} lua call${e==1?``:`s`} still running, did you forget to await a call?`),this.destroyed=!0,this.env=null,t.states[this.stateIdx]=null,s?.unregister(this),t._luauClose(this.state)}};const l=e=>{let t=String(e?.message??e).split(`
`)[0],n=t.match(/^(?:\[string "[^"]*"\]|Script):(\d+):\s*(.*)$/);return n?{line:+n[1],text:n[2]}:{text:t}};async function u(e){let t=await c.createAsync({__emit:(t,n)=>{e.length<300?e.push({kind:t,text:n}):e.length===300&&e.push({kind:`warn`,text:`… وقفنا العرض: بزاف ديال السطور`})}}),[n]=await t.loadstring(`
local emit = __emit
local function show(v, depth)
  if type(v) == "string" then return if depth == 0 then v else '"' .. v .. '"' end
  if type(v) ~= "table" then return tostring(v) end
  local mt = getmetatable(v)
  if type(mt) == "table" and mt.__tostring then return tostring(v) end
  if depth > 3 then return "{...}" end
  local parts, n = {}, #v
  for i = 1, n do table.insert(parts, show(v[i], depth + 1)) end
  local keys = {}
  for k in v do
    if not (type(k) == "number" and k >= 1 and k <= n and k % 1 == 0) then table.insert(keys, k) end
  end
  table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
  for _, k in keys do
    table.insert(parts, (if type(k) == "string" then k else "[" .. tostring(k) .. "]") .. " = " .. show(v[k], depth + 1))
  end
  return if #parts == 0 then "{}" else "{ " .. table.concat(parts, ", ") .. " }"
end
local function join(...)
  local t = table.pack(...)
  for i = 1, t.n do t[i] = show(t[i], 0) end
  return table.concat(t, " ")
end
local clock = 0
return {
  print = function(...) emit("out", join(...)) end,
  warn = function(...) emit("warn", join(...)) end,
  task = table.freeze({ wait = function(n) n = math.max(n or 0, 1 / 60); clock += n; return n end }),
  time = function() return clock end,
}`,`Prelude`,!0)();for(let e of[`print`,`warn`,`task`,`time`])t.env.set(e,n.get?n.get(e):n[e],!0);return t}async function d(e,t){let n=await u(t);try{await n.loadstring(e,`Script`,!0)()}finally{n.destroy()}}async function f(e){let t=[];try{return await d(e,t),{lines:t}}catch(e){return{lines:t,error:l(e)}}}async function p(e,t){let n=[],r=e.split(`
`).length;for(let i of t)try{await d(`${e}
${i.code}`,[]),n.push({name:i.name,ok:!0})}catch(e){let t=l(e),a=t.line!==void 0&&t.line<=r;n.push({name:i.name,ok:!1,text:a?`السطر ${t.line}: ${t.text}`:t.text})}return n}async function m(e){let t=await c.createAsync({});try{return t.loadstring(e,`Script`,!0),null}catch(e){let t=l(e);return t.line?`${t.line}: ${t.text}`:t.text}finally{t.destroy()}}self.onmessage=async e=>{let t=e.data;try{let e=t.kind===`run`?await f(t.source):t.kind===`tests`?await p(t.source,t.tests):await m(t.source);self.postMessage({id:t.id,result:e})}catch(e){self.postMessage({id:t.id,fail:String(e)})}},self.postMessage({ready:!0});